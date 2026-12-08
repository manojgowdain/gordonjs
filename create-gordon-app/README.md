# create-gordon-app

Create a starter GordonJS project:

```sh
npx create-gordon-app my-app
```

Then run `npm install` and `npm run dev` inside the generated directory.

Apps can use either `server.js` or `server.ts`. Install Go 1.26 or newer to
build native executables; the GordonJS SDK bundles Gun, so no separate Gun
installation is needed. Node.js 20 or newer is required for npm/npx and the
GordonJS CLI. Bun can install dependencies and run JS/TS scripts, but does not
yet replace Node.js for the CLI.
