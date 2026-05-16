import { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { getProducts, getCheckoutUrl } from '../lib/shopify';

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

const Products = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState<'single' | 'sectional'>('single');
  const [selectedProduct, setSelectedProduct] = useState<ShopifyProduct | null>(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [shopifyProducts, setShopifyProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const products = await getProducts(20);
        setShopifyProducts(products);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError('Failed to load products');
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Map Shopify products to categories (first 3 = single, next 3 = sectional)
  const singleProducts = shopifyProducts.slice(0, 3);
  const sectionalProducts = shopifyProducts.slice(3, 6);
  const currentProducts = activeCategory === 'single' ? singleProducts : sectionalProducts;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 80 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart(e.clientX);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (isDragging && currentProducts.length > 0) {
      const dragEnd = e.clientX;
      const diff = dragStart - dragEnd;

      if (Math.abs(diff) > 50) {
        const currentIndex = currentProducts.findIndex(p => p?.id === selectedProduct?.id);
        if (diff > 0 && currentIndex < currentProducts.length - 1) {
          setSelectedProduct(currentProducts[currentIndex + 1]);
          setSelectedColor(0);
        } else if (diff < 0 && currentIndex > 0) {
          setSelectedProduct(currentProducts[currentIndex - 1]);
          setSelectedColor(0);
        }
      }
    }
    setIsDragging(false);
  };

  const getShopifyCheckoutUrl = (product: ShopifyProduct) => {
    const variantId = product.variants?.[0]?.id;
    return getCheckoutUrl(product.id, variantId);
  };

  if (loading) {
    return (
      <section id="products" ref={ref} className="py-16 md:py-24 px-6 lg:px-12 bg-brand-ice">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-sans text-brand-slate">Loading products...</p>
        </div>
      </section>
    );
  }

  if (error || currentProducts.length === 0) {
    return (
      <section id="products" ref={ref} className="py-16 md:py-24 px-6 lg:px-12 bg-brand-ice">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-sans text-brand-slate">Products unavailable. Please check back later.</p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="products"
      ref={ref}
      className="relative py-16 md:py-24 px-6 lg:px-12 bg-brand-ice"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.4em] uppercase text-brand-arctic mb-2">
            Shop the Collection
          </p>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light text-brand-midnight mb-2">
            Our Sofas
          </h2>
          <div className="w-10 h-px bg-brand-frost mx-auto" />
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="flex justify-center gap-4 md:gap-8 mb-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <button
            onClick={() => {
              setActiveCategory('single');
              setSelectedProduct(null);
            }}
            className={`font-sans text-xs tracking-[0.2em] uppercase px-4 py-2 transition-all duration-500 ${
              activeCategory === 'single'
                ? 'text-brand-arctic border-b-2 border-brand-arctic'
                : 'text-brand-slate hover:text-brand-midnight'
            }`}
          >
            Armchairs
          </button>
          <button
            onClick={() => {
              setActiveCategory('sectional');
              setSelectedProduct(null);
            }}
            className={`font-sans text-xs tracking-[0.2em] uppercase px-4 py-2 transition-all duration-500 ${
              activeCategory === 'sectional'
                ? 'text-brand-arctic border-b-2 border-brand-arctic'
                : 'text-brand-slate hover:text-brand-midnight'
            }`}
          >
            Sectionals
          </button>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {currentProducts.map((product) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              className="group cursor-pointer"
              onClick={() => {
                setSelectedProduct(product);
                setSelectedColor(0);
              }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.4 }}
            >
              {/* Product Image */}
              <div className="relative mb-4 overflow-hidden bg-brand-snow shadow-lg" style={{ height: '200px' }}>
                <motion.img
                  src={product.images[0] || '/imgs/placeholder.jpg'}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23E8EEF2" width="400" height="300"/%3E%3C/svg%3E';
                  }}
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-brand-midnight/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="font-sans text-xs tracking-widest uppercase text-brand-snow border border-brand-snow px-4 py-2">
                    View Details
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-1">
                <h3 className="font-serif text-lg text-brand-midnight">
                  {product.title}
                </h3>
                <p className="font-sans text-xs text-brand-slate leading-relaxed line-clamp-1">
                  {product.description}
                </p>
                <p className="font-mono text-base text-brand-arctic">
                  {product.currencyCode} {product.price}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Product Detail Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
            >
              {/* Backdrop */}
              <motion.div
                className="absolute inset-0 bg-brand-snow/95 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />

              {/* Modal Content */}
              <motion.div
                className="relative z-10 w-full max-w-[320px] md:max-w-4xl bg-brand-snow p-4 md:p-8 shadow-2xl"
                initial={{ opacity: 0, scale: 0.4, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.4, y: 40 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center text-brand-slate hover:text-brand-midnight transition-colors duration-300"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                  {/* Image Gallery */}
                  <div className="space-y-2">
                    <div className="relative aspect-[4/5] bg-brand-ice overflow-hidden max-h-[250px] md:max-h-none">
                      <motion.img
                        key={selectedColor}
                        src={selectedProduct.images[selectedColor] || selectedProduct.images[0]}
                        alt={selectedProduct.title}
                        className="w-full h-full object-cover"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23E8EEF2" width="400" height="500"/%3E%3C/svg%3E';
                        }}
                      />
                    </div>

                    {/* Image Thumbnails */}
                    {selectedProduct.images.length > 1 && (
                      <div className="flex justify-center gap-2 flex-wrap">
                        {selectedProduct.images.map((img, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedColor(index)}
                            className={`w-16 h-16 border-2 overflow-hidden ${
                              selectedColor === index ? 'border-brand-arctic' : 'border-transparent'
                            }`}
                          >
                            <img src={img} alt="" className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-col justify-center">
                    <h3 className="font-serif text-xl md:text-3xl text-brand-midnight mb-2 md:mb-4">
                      {selectedProduct.title}
                    </h3>
                    <div className="w-8 md:w-10 h-px bg-brand-frost mb-2 md:mb-4" />
                    <p className="font-sans text-xs md:text-sm text-brand-slate leading-relaxed mb-4 md:mb-6">
                      {selectedProduct.description}
                    </p>
                    <p className="font-mono text-xl md:text-2xl text-brand-arctic mb-4 md:mb-6">
                      {selectedProduct.currencyCode} {selectedProduct.price}
                    </p>

                    {/* Features */}
                    <div className="grid grid-cols-2 gap-2 md:gap-3 mb-4 md:mb-6">
                      <div className="border border-brand-glacier p-2 md:p-3">
                        <p className="font-mono text-[10px] md:text-xs text-brand-arctic mb-0.5 md:mb-1">Material</p>
                        <p className="font-sans text-[10px] md:text-xs text-brand-midnight">Wide-Wale Corduroy</p>
                      </div>
                      <div className="border border-brand-glacier p-2 md:p-3">
                        <p className="font-mono text-[10px] md:text-xs text-brand-arctic mb-0.5 md:mb-1">Fill</p>
                        <p className="font-sans text-[10px] md:text-xs text-brand-midnight">High-Resilience Foam</p>
                      </div>
                      <div className="border border-brand-glacier p-2 md:p-3">
                        <p className="font-mono text-[10px] md:text-xs text-brand-arctic mb-0.5 md:mb-1">Frame</p>
                        <p className="font-sans text-[10px] md:text-xs text-brand-midnight">Solid Wood</p>
                      </div>
                      <div className="border border-brand-glacier p-2 md:p-3">
                        <p className="font-mono text-[10px] md:text-xs text-brand-arctic mb-0.5 md:mb-1">Care</p>
                        <p className="font-sans text-[10px] md:text-xs text-brand-midnight">Removable Covers</p>
                      </div>
                    </div>

                    {/* Buy Button - Links to Shopify */}
                    <a
                      href={getShopifyCheckoutUrl(selectedProduct)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full text-center text-xs md:text-sm py-2 md:py-3 block"
                    >
                      Buy Now on Shopify
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Products;