# Clara Di Sorbo · Portfolio

Personal portfolio site, in English and Spanish. It shows my work on websites and online stores (WordPress, WooCommerce, Shopify) with three case studies: Choca, Confluencia and Balnes Europe, plus earlier WordPress sites.

## Stack

- React + Vite
- Plain CSS, no UI library
- Deployed on Vercel

## How it is organized

- `src/content.js`: all the copy, in English (`en`) and Spanish (`es`). Editing text never requires touching the layout.
- `src/App.jsx`: page sections (hero, work, about, contact) and the language toggle. The site opens in the visitor's browser language.
- `public/media/`: screenshots and short screen recordings of each project.

## Run locally

```bash
npm install
npm run dev
```

## How it was built

Built with Claude. I defined the structure and the content of each case, reviewed every change and decided the final design.
