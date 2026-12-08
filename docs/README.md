# GordonJS documentation

The GordonJS documentation site introduces the backend-only framework and
explains its JavaScript/TypeScript development and Go-powered build workflow.

GordonJS apps are authored in `server.js` or `server.ts`. The CLI uses Node.js
for development and the bundled Gun compiler with Go to build a native
executable. You do not write Go code, but Go 1.26 or newer is required for
native builds.

## Development

```sh
npm install
npm run dev
```

## Checks and production build

```sh
npm run check
npm run build
npm run preview
```

## GitHub Pages deployment

Pushing changes to `main` under `docs/` runs the GitHub Actions workflow in
`.github/workflows/deploy-docs.yml`. The workflow checks and builds the site,
then deploys `docs/dist` to GitHub Pages.

In the repository settings, set **Pages → Build and deployment → Source** to
**GitHub Actions** and set the custom domain to `gordonjs.js.org`. The
`docs/public/CNAME` file is copied into the published site; configure the
domain's DNS delegation with JS.ORG as well.
