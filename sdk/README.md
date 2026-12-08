# gordonjs

`gordonjs` is the small HTTP SDK for GordonJS applications. Its current API is
intentionally limited to static routes and JSON responses so it can be
transpiled by the Gun Go engine.

```js
import { createApp, sendJson } from "@manojgowdain/gordonjs";

const app = createApp();

app.get("/", (_request, response) => {
  sendJson(response, 200, { message: "Hello from GordonJS" });
});

app.listen(3000, () => {
  console.log("Listening on http://localhost:3000");
});
```

The package also provides the `gordon` command. In an app project, use the
project scripts so npm can find the locally installed CLI:

- `npm run dev` runs `gordon dev` with TSX.
- `npm run build` compiles `server.ts` or `server.js` into a native executable.
- `npm start` runs the built executable.

For a direct invocation, use `npx gordon dev`. The `gordon` command is not
installed globally by default, so bare `gordon dev` may not be recognized by
your shell.

## Prerequisites

- Go 1.26 or newer is required for `npm run build`. The compatible Gun compiler
  and its Go runtime source are bundled with this SDK; a separate Gun install
  is not needed.
- Node.js 20 or newer is required to run the npm package and its CLI. Bun can
  install dependencies and run JavaScript/TypeScript scripts, but the GordonJS
  CLI currently requires Node.js.
- Write the app entry point as either `server.js` or `server.ts`. The starter
  installs TSX for development; a global TypeScript installation is not
  required.

The bundled Gun source is licensed under GNU AGPL v3; its source and license
are included in `go/`.

## Publishing

The SDK can be published to npm and JSR from this directory. The JavaScript SDK
is MIT-licensed; the bundled Gun source in `go/` is separately licensed under
AGPL-3.0 and is documented in `THIRD_PARTY_NOTICES.md`.

```sh
npm login
npm publish
deno publish
```

`npm publish` publishes the scoped package publicly. `deno publish` publishes
the JSR package and prompts you to authenticate. Increment the version in
`package.json` and `jsr.json` before publishing a later release.
