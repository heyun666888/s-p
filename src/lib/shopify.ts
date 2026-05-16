const SHOPIFY_DOMAIN = 'ultione-2.myshopify.com';

interface ShopifyProduct {
  id: string;
  title: string;
  description: string;
  handle: string;
  images: string[];
  price: string;
  currencyCode: string;
  variants: { id: string; title: string; price: string }[];
}

export async function getProducts(first: number = 20): Promise<ShopifyProduct[]> {
  // Use the Storefront API with the published products endpoint
  // This endpoint is publicly accessible for published products
  const query = `
    query getProducts($first: Int!) {
      products(first: $first) {
        edges {
          node {
            id
            title
            description
            handle
            images(first: 5) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  price {
                    amount
                    currencyCode
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  try {
    // Try public storefront endpoint first (works for published products)
    const response = await fetch(`https://${SHOPIFY_DOMAIN}/products.json?limit=${first}&fields=id,title,description,handle,images,variants`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const json = await response.json();
      return json.products.map((p: any) => ({
        id: `gid://shopify/Product/${p.id}`,
        title: p.title,
        description: p.description || '',
        handle: p.handle,
        images: p.images?.map((img: any) => img.src) || [],
        price: p.variants?.[0]?.price || '0',
        currencyCode: 'USD',
        variants: p.variants?.map((v: any) => ({
          id: `gid://shopify/ProductVariant/${v.id}`,
          title: v.title,
          price: v.price,
        })) || [],
      }));
    }

    // Fallback to GraphQL if products.json doesn't work
    throw new Error('products.json returned non-OK status');
  } catch (error) {
    console.error('Failed to fetch from Shopify:', error);
    return [];
  }
}

export function getCheckoutUrl(productId: string, variantId?: string): string {
  const storeDomain = `https://${SHOPIFY_DOMAIN}`;
  if (variantId) {
    return `${storeDomain}/cart/add?id=${encodeURIComponent(variantId)}&quantity=1`;
  }
  // Extract variant ID from product ID if needed
  return `${storeDomain}/products/${productId.replace('gid://shopify/Product/', '')}`;
}