# TopTop Fragrance Store

Bilingual (**Arabic RTL / French LTR**) fragrance e-commerce storefront built with **Next.js**, **Firebase Firestore**, **Tailwind CSS**, and **Framer Motion**.

**Live Demo:** https://top-top-delta.vercel.app

![Desktop Preview](docs/screenshots/desktop.png)

<p align="center">
  <img src="docs/screenshots/mobile.png" alt="Mobile Preview" width="280" />
</p>

## Features

- **Bilingual RTL/LTR & Dark-First Theme**: Instant Arabic/French and dark/light switching
- **Instant Fragrance Search**: Search by perfume name, olfactory notes, or gender category
- **Product Modal & Cart Drawer**: Multi-size (`30ml` / `50ml` / `100ml`) pricing, cart persistence, and cash-on-delivery checkout via Firestore

## How to Use

1. Copy `.env.example` to `.env.local` and fill in your Firebase project keys.
2. Install dependencies and run locally:
   ```bash
   npm install
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
