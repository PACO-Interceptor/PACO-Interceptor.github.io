# CLAUDE.md

Guidance for Claude Code (claude.ai/code) when changing this repository.

## What this is

The public website of the PACO Interceptor project, https://paco-interceptor.github.io. It is a
[VitePress](https://vitepress.dev) 1.x site using the **default theme** plus one CSS file. The
workflow in `.github/workflows/deploy.yml` builds it and publishes it to GitHub Pages on every push
to `main`, so whatever lands on `main` is live a minute later.

In the repository settings, **Pages > Source must be "GitHub Actions"**. With "Deploy from a
branch" GitHub publishes `README.md` through Jekyll instead of the VitePress build, and the site
shows as a plain unstyled page.

The code itself (ROS 2 workspace, guidance modes, launch files) lives in
[ws_interceptor](https://github.com/PACO-Interceptor/ws_interceptor). This site only summarises it
and links to its wiki; when the two disagree, ws_interceptor is right and the site is updated.

## Build and check

```bash
npm ci               # exact versions from package-lock.json
npm run docs:dev     # live preview at http://localhost:5173
npm run docs:build   # must finish without errors before any push
```

- Always run `npm run docs:build` before committing. VitePress fails the build on dead internal
  page links, but it does **not** check anchors (`/page#section`): after renaming or rewording a
  heading, grep `docs/` for links to its old slug and fix them.
- Dependencies change only on purpose: use `npm install <pkg>` and commit `package.json` and
  `package-lock.json` together. The deploy uses `npm ci`, which fails if they disagree.
- Never commit `node_modules/`, `docs/.vitepress/dist/` or `docs/.vitepress/cache/`.

## Layout

```
docs/
├── index.md              home page (hero + four feature cards, frontmatter only)
├── overview/             mission and CONOPS, requirements, test plan
├── subsystems/           hardware, guidance, vision, control
├── software/             run the simulation, repositories
├── public/               favicon.svg, logo-*.svg, hero-*.svg (served from /)
└── .vitepress/
    ├── config.mts        title, head tags, nav, sidebar, search, edit links
    └── theme/
        ├── index.ts      DefaultTheme + custom.css, nothing else
        └── custom.css    every visual customisation
```

A new page needs both the `.md` file and an entry in the `sidebar` in `config.mts` (and in `nav`
only if it starts a new section). Links between pages are root-relative without extension:
`/subsystems/hardware#recovery-system` (`cleanUrls: true`).

## Keep the visual identity

The look is deliberate. Change content freely; change the design only when asked.

- **Do not** replace the default theme, add a custom `Layout.vue`, add Vue components, Tailwind,
  UI libraries or other CSS files. All styling stays in `theme/custom.css`, overriding VitePress
  classes and `--vp-*` variables.
- **Colours** are CSS variables at the top of `custom.css`: `:root` for light, `.dark` for dark.
  Use the existing variables (`--vp-c-brand-*`, `--paco-*`) instead of hard-coded colours, and
  when adding a colour define it in both blocks. The site opens in dark mode (`appearance: 'dark'`).
  Dark background is `#061219` (`--vp-c-bg`); if it ever changes, update the `theme-color` meta tag
  in `config.mts` to match. Accent is teal (`#19e3c3` dark / `#00917f` light) with blue as second
  accent (`--paco-accent-2`).
- **Fonts**: Saira Semi Condensed for the brand, hero and h1/h2 (`--paco-font-brand`), IBM Plex Sans
  for text, IBM Plex Mono for code and small labels. They load from the Google Fonts link in
  `config.mts`; don't add other font families.
- **Signature details** to preserve: the dot grid and range rings behind the home hero, the mono
  `ROS 2 · PX4 · COMPUTER VISION` label above the hero name, the numbered feature cards
  (`01 / GUIDANCE`) with the teal edge on hover, and the four-point star before each h2.
- **Home animation**: `hero-light.svg` / `hero-dark.svg` are the animated hero (radar sweep, target,
  lock-on, intercept path) in CSS keyframes inside the SVG, no scripts; the hero text and cards rise
  in from `custom.css`. Keep both SVGs in step, keep it light, and keep the `prefers-reduced-motion`
  blocks.
- **Logos** in `docs/public/` are hand-written SVGs with a light and a dark version; edit both
  together and keep the same colours as the CSS.
- After any CSS or config change, check the home page and one doc page in both light and dark mode,
  and at phone width, with `npm run docs:dev`.

## Writing style

- Pages are in **English**; ws_interceptor's code comments and wiki are in Spanish, that's fine.
- Plain and direct: short sentences and paragraphs, lists and tables for numbers. Say what is not
  done yet ("Not all of them are implemented yet") rather than overselling.
- One `#` title per page matching its sidebar text, then `##`/`###` sections.
- Numbers come from the code or the docs, with units in backticks where they are values
  (`5 m/s`). If a value changes in ws_interceptor, change it here too.
- Commands in fenced `bash` blocks that work when pasted. The simulation page must match the
  current launch file in ws_interceptor (e.g. the launch argument name).
- Math uses `$...$` / `$$...$$` (MathJax via `markdown.math`).

## What must never be published

Only public material: no CAD files, manufacturing data, budgets, keys, tokens, internal
hostnames or personal data. Repositories that are still private are named without a link
(as `drone-detector` in `software/repositories.md`) until they are made public.

Personal data in particular: team members' names are fine, but never personal email
addresses, home addresses or phone numbers, and never the exact place where flight tests
happen (no addresses, coordinates, maps, or photos/EXIF that reveal it). Photos of the drone,
the hardware or the simulation are fine.

## Project diary

`docs/diary/index.md` tells the story of the project from the team's LinkedIn posts. One `##` per
post, `## YYYY-MM-DD · Title` with the date the post was published, newest first. Each entry is a
few plain sentences on what was done, links to the pages that hold the current details, and ends
with `[Original post](...)`. Entries are not rewritten when the project changes: the linked pages
carry the current version.

Media go in `docs/public/diary/` as `YYYY-MM-DD-slug.ext`: photos as `.jpg` cropped to the photo
(no LinkedIn UI), animations as `.gif`, videos as `.mp4` with a `.jpg` poster of the same name.
Strip all metadata (EXIF, GPS, comments) before committing. Check the post text and the media for
the personal data above; no maps, coordinates or views that reveal where flight tests happen.
