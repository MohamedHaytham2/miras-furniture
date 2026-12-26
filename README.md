# Nawa — Furniture & Interiors

A one-page store landing site for a home-furniture and interiors brand: slim navigation,
a hero, a filterable trending-products grid, a craft story, a limited-time offer band with a
live countdown, customer reviews, and a contact section with a showroom map.

Built as static HTML, CSS and vanilla JavaScript — no build step, no dependencies.

## Sections

1. **Top bar + navigation** — logo, section links, search, wishlist, cart, account, mobile drawer.
2. **Hero** — headline, intro, two calls to action, four service promises, product image with a floating best-seller card.
3. **Trending products** — category chips (Sofas, Chairs, Tables, Beds, Storage, Decor) that filter the grid, add-to-bag, wishlist hearts, search.
4. **Our craft** — workshop story with three feature cards.
5. **Autumn sale** — live countdown to Sunday midnight and an email capture card.
6. **Reviews** — swipeable, auto-playing testimonial carousel.
7. **Contact** — validated enquiry form, showroom details and an illustrated location map.
8. **Footer** — newsletter, quick links, customer care, social and payment methods.

## Palette

A deep navy family, deliberately away from the ember orange used elsewhere:
navy ink `#16305a`, midnight `#0d2143`, slate blue `#35618e`, dusty blue `#8099b3`,
mist `#e8edf3`, warm cream `#f7f5f0`, with brass `#b08d57` on the star ratings only.
Display type is Fraunces, body is Inter. Every colour is a CSS custom property in `:root`,
so the palette can be swapped without touching layout.

## Files

```
index.html
assets/css/styles.css
assets/js/main.js
assets/img/*.webp
```

## Repo and URL

- Repository: `MohamedHaytham2/miras-furniture`
- Live site: https://mohamedhaytham2.github.io/miras-furniture/

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Notes

- Product photography and the workshop image are AI-generated for this demo; the location map is an
  illustration drawn in SVG, not a real place. The site carries no address, no email and no social links.
- Store details are placeholders: the phone reads 0100 000 0000, there is no street address, email or social account, and the prices are sample content.
- Responsive from 360 px up; no horizontal scroll; forms validate and confirm inline.
