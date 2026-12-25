# amjulian.com

Julian Atehortua's personal site. One static page: who I am, what I'm building, where to find me.

Built with [Astro](https://astro.build), no client-side JavaScript, no backend. Deployed on Cloudflare.

## Run it locally

Needs Node 22 or newer.

```bash
npm install
npm run dev
```

The site is at `http://localhost:4321`. Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves `dist/` locally |
| `npm run check` | Type-checks the Astro and TypeScript files |
| `npm run todos` | Lists every placeholder still open |

## Where things live

| Path | What |
| --- | --- |
| `src/content/site.ts` | **All copy and links.** Edit the page's words here. |
| `src/pages/index.astro` | The page: the blocks (hero, now, Transmute, selected work, footer; writing is switched off until a first post) and its layout CSS |
| `src/components/SectionHeader.astro` | The numbered tab that opens each section |
| `src/styles/tokens.css` | Design tokens: colour, type, spacing |
| `src/styles/julian.css` | Shared components (`jn-` classes): buttons, sheets, tabs, highlighter, stamp |
| `src/assets/` | Images. Astro resizes and converts them at build time |
| `public/` | Files served as they are: favicon, `robots.txt` |

To swap the Transmute screenshot or the portrait, replace the file in `src/assets/` (or import a new one at the
top of `src/content/site.ts`). To publish a first post, add it to `writing.posts` and set `writing.show` to `true`.

## Design

The look is my own design system, "Julian": a used field notebook. Green graph paper, a terracotta cover,
a blue ballpoint for anything you can click, and one highlighter swipe per view. Square corners, hard offset
shadows, no gradients. The tokens in `src/styles/tokens.css` are copied from that system; change them there first.

Fonts are self-hosted from [Fontsource](https://fontsource.org) packages (Archivo Narrow, Schibsted Grotesk,
IBM Plex Mono, Nanum Pen Script, all under the SIL Open Font License), so the page makes no third-party requests.

## Deploy

Cloudflare builds and publishes every push to `main` (Workers Builds, connected to this repo). The site is
static files only: `wrangler.jsonc` tells Cloudflare to serve `dist/`, and there is no Worker code.

Project settings, set once in the Cloudflare dashboard (Workers & Pages → Create → import this repository):

| Setting | Value |
| --- | --- |
| Project name | `amjulian-com` (must match `name` in `wrangler.jsonc`) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

The custom domain `amjulian.com` is attached in the project's Settings → Domains & Routes; Cloudflare issues
the certificate. Cloudflare Web Analytics is turned on in the dashboard, so there is no analytics code in this repo.

There are no secrets, API keys or environment files here, and the build needs none.
