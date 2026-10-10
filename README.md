# PACO-Interceptor.github.io

Source of the project website: https://paco-interceptor.github.io

Built with [VitePress](https://vitepress.dev), the same tool behind the [PX4 guide](https://docs.px4.io). A GitHub Actions workflow builds the site and publishes it to GitHub Pages on every push to `main`.

## Local preview

```bash
npm ci               # installs the exact versions in package-lock.json
npm run docs:dev     # http://localhost:5173
npm run docs:build   # writes docs/.vitepress/dist
```

## Where things are

```
docs/
├── index.md              home page
├── overview/             mission, CONOPS and requirements
├── subsystems/           hardware, guidance, vision, control
├── software/             simulation and repositories
└── .vitepress/
    ├── config.mts        title, navigation and sidebar
    └── theme/custom.css  colours and fonts
```

To add a page, create the `.md` file and add it to the sidebar in `config.mts`.

Only public material goes here: no CAD files, manufacturing data, budgets, keys or personal data.
