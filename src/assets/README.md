# Photos

## Site photos: `site/`

The banners and tiles use free Unsplash photos by default (see `src/utils/sitePhotos.ts`).
To use your own, drop a file here with the same name. No code changes needed.

- `hero-running.jpg`, `hero-football.jpg`, `hero-cricket.jpg`: home page slideshow (wide, about 2000 × 1200)
- `category-<slug>.jpg`: category tiles and category page banners, for example `category-running.jpg`
  (slugs: running, football, cricket, badminton, training, accessories)
- `promo-football.jpg`, `promo-cricket.jpg`: banners on the home page
- `newsletter.jpg`, `signin.jpg`: newsletter band and the sign-in page

## Product photos: `products/` (sample data only)

- `<product-slug>-<colour>-<n>.jpg`: photos of one colour, for example `velocity-runner-black-1.jpg`
- `<product-slug>-<n>.jpg`: photos used for every colour

The product slug is the last part of the product page address (`/products/velocity-runner`).
Use 4:5 portrait photos (for example 1200 × 1500), JPG or WebP, under about 300 KB each.
Use photos of your own stock here, so each colour shows the real thing.
When the backend is ready, product photos are uploaded from the admin instead.
