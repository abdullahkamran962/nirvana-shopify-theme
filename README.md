# NIRVANA – Shopify Online Store 2.0 Theme

A custom Shopify theme for a lifestyle store, built from scratch in Liquid, CSS and JavaScript. Every homepage section can be edited in the Shopify theme editor.

![Nirvana collage](portfolio/01-nirvana-collage.jpg)

## Features

- Custom NIRVANA wordmark (inline SVG)
- Editable homepage: hero with optional reviews badge, category grid, sale countdown, trending products, trust bar and newsletter
- Add to cart without page reloads, with the cart count updated live
- Variant picker, product gallery thumbnails and collection sorting
- Product, collection, cart, search, blog, article, 404, password, gift card and customer account pages
- Responsive layout for phones, tablets and desktops
- Passes `shopify theme check` with zero errors

## Folders

| Folder | What it is |
|---|---|
| `theme/` | The Shopify theme. |
| `demo/` | Static HTML preview of the homepage. |
| `portfolio/` | Portfolio images of the design. |

## Install

**Upload:** zip the *contents* of `theme/` (so `layout/`, `sections/` and the other folders sit at the top of the zip), then in Shopify admin go to **Online Store → Themes → Add theme → Upload zip file**.

**Shopify CLI:**

```bash
cd theme
shopify theme dev --store your-store.myshopify.com
```

## Notes

The demo uses sample products and prices. The reviews badge in the theme is empty by default: enter only real ratings. Photos in `demo/` are placeholders for presentation only. Replace them with your own before using the theme for a real store.
