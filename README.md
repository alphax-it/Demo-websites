# AlphaX Showcase — Premium Multi-Store E-commerce Demo

**Designed & Developed by AlphaX IT Solutions**  
Website: https://alphaxitsolutions.vercel.app/  
Email: alphax.itsolution@gmail.com

AlphaX Showcase is a frontend-only demonstration platform showcasing **seven independent retail storefronts** with distinct visual identities, typography systems, mock catalogs (140+ products), custom product builders, and store-isolated shopping experiences.

> **Demonstration Notice:** All products, pricing, sample gold rates, certifications, reviews, and checkout confirmations are fictional demonstration data. No backend, database, authentication, or real payment processing is included.

## Storefronts Included

| Storefront | Route | Vertical | Typography |
| :--- | :--- | :--- | :--- |
| **AlphaX Showcase** | `/` | Digital Agency Landing | Inter |
| **The Velvet Oven** | `/cakes` | Cake & Bakery | Playfair Display & DM Sans |
| **Thanga Weaves** | `/silks` | Silk & Sarees | Cormorant Garamond & Manrope |
| **The Gift Story** | `/gifts` | Personalized Gifts | Fraunces & Plus Jakarta Sans |
| **Oak & Origin** | `/furniture` | Furniture & Home Decor | Cormorant Garamond & Inter |
| **Aurelia Jewels** | `/jewellery` | Fine Jewellery | Bodoni Moda & Jost |
| **Volt Studio** | `/electronics` | Electronics & Audio | Space Grotesk & Inter |
| **Apex Athletics** | `/sports` | Sports & Fitness | Barlow Condensed & Inter |

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **State & Persistence:** Zustand + LocalStorage (`alphax-showcase-storage-v2`)

## Local Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

Optional environment variable for WhatsApp client enquiry integration (if omitted, enquiries fall back to email):

```env
NEXT_PUBLIC_ALPHAX_WHATSAPP=
```

## Verification & Production Build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`).
4. Optionally add `NEXT_PUBLIC_ALPHAX_WHATSAPP` in **Environment Variables**.
5. Click **Deploy**.
