# Orbis website

The website of Orbis, built with Node.js and published to GitHub Pages by GitHub Actions. It has no package dependencies, so there is nothing to install.

## Run it

Needs Node.js 20 or newer.

| Command | What it does |
|---|---|
| `npm run dev` | Preview at http://localhost:3000 and rebuild when a file changes (refresh the browser to see it) |
| `npm run build` | Build the site into `dist/` |
| `npm test` | Build, then check links, files, titles and picture descriptions |

## Publish it

1. In the repository on GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**. This is needed once.
2. Push to `main`. The workflow in `.github/workflows/deploy.yml` tests, builds and publishes the site.

The address is https://orbis-hq.github.io. For your own domain, add it under **Settings > Pages** and change `url` in `site.config.js`.

## Change it

| To change | Edit |
|---|---|
| Contact email, address of the site | `site.config.js` |
| The four product titles and which apps deliver each one | `src/content/suites.js` |
| App page text | `src/content/products.js` |
| Services, cloud services, how we work, the choices in the custom request form | `src/content/services.js` |
| Page layouts | `src/pages/` |
| Header, footer | `src/layout.js` |
| Colours, type, spacing | `src/assets/site.css` |

**Set the contact email first.** While `email` in `site.config.js` is empty, both forms (Contact, and "Need something of your own?" on the home page) open a public GitHub issue.

## Pictures

The laptops, the server hall and the logo animation are 3D renders made for this site. The app screens on them are illustrations that follow the layout of the Windows apps, filled with the results the apps produce from their own fictional sample files. Replace them with real screenshots when available.

The photos are free to use under CC0:

| File | Source |
|---|---|
| `team-960.webp` | Direct Media, [StockSnap](https://stocksnap.io/photo/business-people-IDYMLGDH3I) |
| `warehouse-1024.webp` | [rawpixel](https://www.rawpixel.com/image/5964922/small-warehouse-spare-parts-and-components) |
| `racks-1024.webp` | [rawpixel](https://www.rawpixel.com/image/5914966/image-public-domain-technology-free) |

The font is Inter, under the SIL Open Font License (`src/assets/fonts/OFL.txt`).
