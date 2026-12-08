# GordonJS starter app

```powershell
npm install
npm run dev
```

Build and run the native executable with:

```powershell
npm run build
npm start
```

Install Go 1.26 or newer to build the native executable. The `gordonjs` package
bundles the compatible Gun compiler and runtime source, so a separate Gun
installation is not needed.

Node.js 20 or newer is required for npm and the GordonJS CLI. Bun can install
dependencies and run JS/TS scripts, but does not yet replace Node.js for the
CLI. Use either `server.ts` or `server.js` as the entry point; the starter
installs TSX for development, so a global TypeScript installation is not
required.
