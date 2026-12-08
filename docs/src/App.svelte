<script lang="ts">
  const svelteKitExample = [
    'import { error } from "@sveltejs/kit";',
    'import { GORDON_API_URL } from "$env/static/private";',
    "",
    "export async function load({ fetch }) {",
    '  const response = await fetch(`${GORDON_API_URL}/health`);',
    "  if (!response.ok) {",
    '    error(response.status, "GordonJS API request failed");',
    "  }",
    "  return { health: await response.json() };",
    "}"
  ].join("\n");
  const corsExample = [
    'import cors from "cors";',
    "",
    'app.use(cors({ origin: "https://app.example.com" }));'
  ].join("\n");
</script>

<svelte:head>
  <title>GordonJS docs: SvelteKit integration</title>
  <meta
    name="description"
    content="Use SvelteKit as a frontend for a separate GordonJS native API."
  />
</svelte:head>

<header id="top">
  <a class="brand" href="#top">GordonJS</a>
  <nav aria-label="Main navigation">
    <a href="#quickstart">Quickstart</a>
    <a href="#sveltekit">SvelteKit</a>
    <a href="#limits">Compatibility</a>
  </nav>
</header>

<main>
  <section class="hero">
    <p class="eyebrow">GordonJS integration guide</p>
    <h1>Use SvelteKit with a <span>GordonJS API</span></h1>
    <p>
      Keep your SvelteKit application and GordonJS native API as separate
      services, and connect them with HTTP.
    </p>
    <a class="button" href="#sveltekit">Read the integration guide</a>
  </section>

  <section id="quickstart">
    <h2>Architecture</h2>
    <p>
      SvelteKit renders the UI with its own supported adapter. GordonJS serves
      API routes from a separate <code>server.js</code> or
      <code>server.ts</code> entry and builds that API into a Go executable.
    </p>
    <pre><code>Browser -> SvelteKit app -> GordonJS HTTP API</code></pre>
    <p>
      Use Node.js for SvelteKit and install Go 1.26 or newer to build the
      GordonJS API. The SDK bundles Gun; you do not need to install Gun
      separately.
    </p>
  </section>

  <section id="sveltekit">
    <h2>Call GordonJS from SvelteKit</h2>
    <ol>
      <li>
        Start your GordonJS API on a known address, such as
        <code>http://127.0.0.1:3000</code>. The sample app exposes
        <code>GET /health</code>.
      </li>
      <li>
        Set a server-only environment variable in the SvelteKit app:
        <code>GORDON_API_URL=http://127.0.0.1:3000</code>.
      </li>
      <li>
        Fetch the API from a server load function, for example in
        <code>src/routes/+page.server.ts</code>:
      </li>
    </ol>
    <pre><code>{svelteKitExample}</code></pre>
    <p>
      A server-only load keeps the API address private and avoids browser
      cross-origin requests. If browser code calls GordonJS directly, the API
      needs CORS middleware configured for the frontend origin. For example,
      install <code>cors</code> and allow only the origin you use:
    </p>
    <pre><code>{corsExample}</code></pre>
  </section>

  <section id="limits" class="notice">
    <h2>Compatibility boundary</h2>
    <p>
      This is a separate-service integration, not native SvelteKit support.
      GordonJS does not compile <code>.svelte</code> files or SvelteKit routes,
      hooks, or adapters. Build and deploy the SvelteKit app with its own
      tooling and adapter; use <code>gordon build</code> only for the
      GordonJS API entry point.
    </p>
    <p>
      See the
      <a href="https://svelte.dev/docs/kit/load">SvelteKit load documentation</a>
      and
      <a href="https://svelte.dev/docs/kit/adapter-node">adapter-node documentation</a>
      for SvelteKit deployment details.
    </p>
  </section>
</main>

<footer>
  <span>GordonJS · Go-powered JavaScript</span>
  <a href="https://github.com/gordonjs">GitHub</a>
</footer>

<style>
  header,
  main,
  footer {
    width: min(100% - 2rem, 940px);
    margin: 0 auto;
  }

  header {
    min-height: 76px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #252d43;
  }

  .brand {
    color: #fff;
    font-size: 1.2rem;
    font-weight: 750;
    text-decoration: none;
  }

  nav {
    display: flex;
    gap: 1.25rem;
  }

  nav a,
  footer {
    color: #aab5cb;
  }

  .hero {
    padding: 6rem 0 4.5rem;
  }

  .eyebrow {
    color: #91a7ff;
    font-weight: 650;
  }

  h1 {
    font-size: clamp(2.6rem, 8vw, 5rem);
    line-height: 1.08;
    letter-spacing: -0.05em;
  }

  h1 span {
    color: #91a7ff;
  }

  .button {
    display: inline-block;
    margin-top: 1rem;
    padding: 0.7rem 1rem;
    border-radius: 0.55rem;
    background: #6f83ff;
    color: #fff;
    font-weight: 700;
    text-decoration: none;
  }

  section {
    padding: 2rem 0;
  }

  pre,
  .notice {
    padding: 1.2rem;
    border: 1px solid #29334c;
    border-radius: 0.7rem;
    background: #11182a;
    overflow-x: auto;
  }

  code {
    color: #c4d2ff;
  }

  footer {
    display: flex;
    justify-content: space-between;
    padding: 2rem 0;
    border-top: 1px solid #252d43;
  }

  @media (max-width: 600px) {
    header {
      align-items: flex-start;
      flex-direction: column;
      padding: 1rem 0;
    }

    nav {
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .hero {
      padding-top: 4rem;
    }
  }
</style>
