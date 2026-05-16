# ULTI ONE Sofa Website - 部署与使用教程

## 项目概述

这是一个高端压缩沙发销售网站，使用 React + TypeScript + Vite + Tailwind CSS 构建。

**在线预览**: https://kme7kzqzc1wk.space.minimaxi.com

---

## 第一部分：部署教程

### 方式一：Vercel 部署（推荐）

1. **注册 Vercel 账号**
   - 访问 https://vercel.com
   - 使用 GitHub/GitLab 账号登录

2. **上传代码到 GitHub**
   ```bash
   cd /workspace/forma-sofa

   # 初始化 Git（如果还没有）
   git init
   git add .
   git commit -m "Initial commit"

   # 创建 GitHub 仓库并推送
   # 在 GitHub 上创建新仓库，然后：
   git remote add origin https://github.com/YOUR_USERNAME/ulti-one-sofa.git
   git branch -M main
   git push -u origin main
   ```

3. **在 Vercel 中导入项目**
   - 登录 Vercel，点击 "New Project"
   - 选择刚才创建的 GitHub 仓库
   - 点击 "Deploy"
   - 等待部署完成，获取域名

### 方式二：Netlify 部署

1. **注册 Netlify 账号**
   - 访问 https://netlify.com

2. **构建生产版本**
   ```bash
   cd /workspace/forma-sofa
   npm run build
   ```

3. **拖拽部署**
   - 在 Netlify 后台选择 "Sites" → "Add new site" → "Deploy manually"
   - 将 `/workspace/forma-sofa/dist` 文件夹拖入

### 方式三：Shopify Hydrogen 部署（推荐用于 Shopify 后端）

如需与 Shopify 深度集成，建议迁移到 Shopify Hydrogen：
```bash
npm create @shopify/hydrogen@latest -- --template DemoStore --language TS
```

---

## 第二部分：修改网站内容

### 1. 修改文字内容

所有页面组件位于 `src/components/` 目录下：

| 文件 | 对应页面 | 说明 |
|------|----------|------|
| `HeroVideo.tsx` | 首屏 Hero 区域 | 视频背景、标语 |
| `Philosophy.tsx` | Our Philosophy | 品牌理念介绍 |
| `Technology.tsx` | The Innovation | 压缩技术创新 |
| `Scenarios.tsx` | Find Your Spot | 使用场景 |
| `Products.tsx` | Our Sofas | 产品列表 |
| `Details.tsx` | Craftsmanship | 工艺细节 |
| `Footer.tsx` | 页脚 | 联系信息 |

**修改示例：**
```tsx
// 打开 src/components/HeroVideo.tsx
// 找到需要修改的文字，直接替换

// 例如修改 Hero 标语：
<h1 className="font-serif text-5xl md:text-7xl text-white">
  "Your New Text Here"  // 直接替换这个文字
</h1>
```

### 2. 更换产品图片

产品图片路径在 `src/components/Products.tsx` 中定义：

```tsx
// 第 14-18 行，单人沙发图片
images: [
  '/imgs/你的图片1.jpg',  // 替换为你的图片路径
  '/imgs/你的图片2.jpg',
  '/imgs/你的图片3.jpg',
],

// 第 55-59 行，三人沙发图片
images: [
  '/imgs/你的图片4.jpg',
  '/imgs/你的图片5.jpg',
  '/imgs/你的图片6.jpg',
],
```

**图片更换步骤：**

1. 将新图片放入 `public/imgs/` 目录
2. 支持格式：`.jpg`, `.png`, `.webp`
3. 建议尺寸：
   - 产品列表图：800×600px
   - Hero 背景图：1920×1080px

### 3. 修改公司/品牌信息

在 `src/App.tsx` 中修改导航栏：

```tsx
// 导航栏 Logo
<motion.a
  href="#"
  className="font-serif text-xl text-white tracking-wider"
>
  ULTI ONE  // 替换为你的品牌名
</motion.a>
```

### 4. 修改联系方式

在 `src/components/Footer.tsx` 和 `src/components/Contact.tsx` 中修改：

```tsx
// Footer.tsx 第 40-55 行
<p className="font-sans text-sm text-white/70">
  contact@ulti-one.com  // 替换为你的邮箱
</p>

// Contact.tsx
<p>+1 (555) 123-4567  // 替换为你的电话
```

### 5. 修改产品名称和价格

在 `src/components/Products.tsx` 中：

```tsx
// 第 9-18 行，产品数据
{
  id: 'single-1',
  name: 'Nova Armchair',  // 产品名称
  price: '$469',          // 价格
  description: '...',     // 描述
  colors: ['#1a1a1a'],   // 颜色代码
  colorNames: ['Midnight Black'],  // 颜色名称
},
```

---

## 第三部分：Shopify 后端接入指南

### 方案一：Storefront API（前端分离）

1. **获取 Shopify API 密钥**
   - 登录 Shopify Admin
   - 进入 Apps → Develop apps
   - 创建私有应用，获取 Storefront API token

2. **创建 Shopify API 客户端**
```bash
npm install @shopify/hydrogen-react
```

3. **修改产品数据获取方式**
```tsx
// 创建 src/lib/shopify.ts
import { createStorefrontClient } from '@shopify/hydrogen-react';

export const shopifyClient = createStorefrontClient({
  storeDomain: 'your-store.myshopify.com',
  storefrontToken: 'your-storefront-token',
});
```

4. **获取产品数据**
```tsx
const { data } = useShopify(shopifyClient, {
  query: `
    query {
      products(first: 10) {
        edges {
          node {
            id
            title
            description
            images(first: 3) {
              edges {
                node {
                  url
                }
              }
            }
            priceRange {
              minVariantPrice {
                amount
              }
            }
          }
        }
      }
    }
  `
});
```

### 方案二：Buy Button / 外部Checkout

在产品页面添加 Shopify Buy Button：

```tsx
// 在 Products.tsx 的详情弹窗中添加
<div id="shopify-buy-button"></div>

<script
  dangerouslySetInnerHTML={{
    __html: `
      window.BUYFRIDAYBUYID = 'your-buy-button-id';
      var script = document.createElement('script');
      script.src = 'https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js';
      document.getElementById('shopify-buy-button').appendChild(script);
    `
  }}
/>
```

### 方案三：Liquid 嵌入（传统方式）

将 React 构建的静态文件部署为 Shopify 的外部资源，然后在 Liquid 模板中引用。

---

## 第四部分：常用配置

### 颜色主题修改

在 `src/index.css` 中修改：

```css
:root {
  --color-arctic: #8BAABB;      /* 主色调 */
  --color-midnight: #0A1628;   /* 深蓝黑色 */
  --color-ice: #E8EEF2;        /* 冰蓝色背景 */
  /* ... 其他颜色 */
}
```

### 字体修改

在 `index.html` 中替换 Google Fonts：

```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

然后在 Tailwind 配置中应用：

```js
// tailwind.config.js
fontFamily: {
  sans: ['Your Font', 'sans-serif'],
}
```

---

## 第五部分：本地开发

```bash
# 进入项目目录
cd /workspace/forma-sofa

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

---

## 技术支持

如需进一步定制开发，请联系开发者。

---

*最后更新：2026年5月14日*