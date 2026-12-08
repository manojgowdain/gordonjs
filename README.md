# GordonJS

**GO-powered · Runtime · Development · Optimized Native execution**

GordonJS is an experimental JavaScript/TypeScript HTTP framework that builds
supported applications into native Go executables using the Gun compiler.

## Current MVP

- SDK package: `sdk/` (`gordonjs`)
- CLI: `gordon dev`, `gordon build`, `gordon start`
- App generator: `create-gordon-app/`
- Documentation site: `docs/`
- Example application: `server/server.js`

The current engine supports a limited JavaScript/TypeScript subset. It does not
provide full Node.js or Express compatibility. The SDK bundles the compatible
Gun compiler and its runtime source, so a separate Gun installation is not
needed. Go is still required to build native app executables.

## Prerequisites

- Go 1.26 or newer to build a native executable.
- Node.js 20 or newer to use npm/npx and the GordonJS CLI. Bun can install
  dependencies and run JavaScript/TypeScript scripts, but it does not yet
  replace Node.js for the GordonJS CLI.
- Choose JavaScript (`server.js`) or TypeScript (`server.ts`) for the app
  entry point. The starter includes TSX for development; a global TypeScript
  installation is not required.

The bundled Gun compiler source is licensed under GNU AGPL v3; its source and
license are included in `sdk/go/`.

## Run the example

From `server/`, install dependencies and use:

```powershell
npm run dev
npm run build
npm start
```

The build command uses the Gun compiler bundled with the SDK.

## Create an app

After publishing the generator package:

```sh
npx create-gordon-app my-app
```

Then follow the generated project's README.

## Run tests

From the repository root, run the SDK, CLI, and app-generator tests with:

```sh
node --test
```

The CLI integration test builds and runs a native server, so it requires Go
1.26 or newer.
# gordonjs
