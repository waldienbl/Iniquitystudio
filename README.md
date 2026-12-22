# Iniquity Studio

The website for Iniquity, at [iniquitystudio.com](https://www.iniquitystudio.com/). It is a plain HTML, CSS and JavaScript site with no build step, hosted on Cloudflare Workers.

## Where things are

- `public/index.html`: the page and its text
- `public/assets/style.css`: the look, including the phone layout at the bottom
- `public/assets/script.js`: the character descriptions, the character picker and the map zoom
- `public/assets/img`, `public/assets/video`: drawings and teasers
- `src/index.js`: lets the teasers play on iPhones and in Safari
- `wrangler.jsonc`: Cloudflare settings

## Preview on your computer

    npx wrangler dev

## Put it online

In the Cloudflare dashboard, go to Workers & Pages, create an application, and import this repository. Leave the build command empty and use `npx wrangler deploy` as the deploy command. After that, every push to `main` updates the site.

Cloudflare accepts files up to 25 MiB each, so compress any new videos to below that.
