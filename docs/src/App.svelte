<script lang="ts">
  const serverExample = [
    'import { createApp, sendJson } from "@manojgowdain/gordonjs";',
    "",
    "const app = createApp();",
    "",
    'app.get("/", (_request, response) => {',
    '  sendJson(response, 200, { message: "Hello from GordonJS" });',
    "});",
    "",
    'app.listen(3000, () => console.log("Listening on :3000"));'
  ].join("\n");
</script>

<svelte:head>
  <title>GordonJS — Backend apps in JavaScript, built with Go</title>
  <meta
    name="description"
    content="Build backend services in JavaScript or TypeScript with GordonJS, then compile them into native Go-powered executables."
  />
</svelte:head>

<header id="top">
  <a class="brand" href="#top"><span class="brand-mark">G</span> GordonJS</a>
  <nav aria-label="Main navigation">
    <a href="#what-is">What is GordonJS?</a>
    <a href="#quickstart">Quickstart</a>
    <a href="#production-performance">Production performance</a>
  </nav>
</header>

<main>
  <section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">Backend development · JavaScript &amp; TypeScript</p>
      <h1>Write the code you love. <span>Ship a native server.</span></h1>
      <p class="hero-description">
        GordonJS lets you build backend services in familiar JavaScript or
        TypeScript and compile them into native executables with Go.
      </p>
      <div class="hero-actions">
        <a class="button primary" href="#quickstart">Get started</a>
        <a class="button secondary" href="#what-is">How it works</a>
      </div>
      <p class="hero-note">
        You write JS or TS, not Go. Go is the toolchain behind your production
        build.
      </p>
    </div>
    <div class="hero-flow" aria-label="GordonJS build flow">
      <span class="flow-label">Your workflow</span>
      <div class="flow-step"><b>01</b><span>Write <code>server.ts</code></span></div>
      <div class="flow-arrow" aria-hidden="true">↓</div>
      <div class="flow-step"><b>02</b><span><code>npm run build</code></span></div>
      <div class="flow-arrow" aria-hidden="true">↓</div>
      <div class="flow-step output"><b>03</b><span>Native executable</span></div>
    </div>
  </section>

  <section id="what-is" class="section">
    <div class="section-heading">
      <p class="eyebrow">The idea</p>
      <h2>What is GordonJS?</h2>
      <p>
        A backend-only, Go-powered server framework for people who prefer
        building in JavaScript and TypeScript. Use it for HTTP servers and APIs,
        not browser interfaces or frontend apps. GordonJS uses Go in the build
        toolchain to produce a native server executable.
      </p>
    </div>

    <div class="meaning-grid" aria-label="What the name Gordon means">
      <article class="meaning-card">
        <span>GO</span>
        <h3>Go-powered</h3>
        <p>Go helps power the native build and deployment story.</p>
      </article>
      <article class="meaning-card">
        <span>R</span>
        <h3>Runtime</h3>
        <p>A runtime for building HTTP server applications.</p>
      </article>
      <article class="meaning-card">
        <span>D</span>
        <h3>Development</h3>
        <p>Develop with JavaScript or TypeScript.</p>
      </article>
      <article class="meaning-card">
        <span>ON</span>
        <h3>Optimized Native execution</h3>
        <p>The project goal: a native executable for deployment.</p>
      </article>
    </div>
    <p class="fine-print">
      “Optimized” describes the project’s goal, not a performance benchmark.
      Measure your own workload before choosing a runtime.
    </p>
  </section>

  <section id="quickstart" class="section">
    <div class="section-heading">
      <p class="eyebrow">Start building</p>
      <h2>From zero to server</h2>
      <p>Create a starter app, run it in development, then build it for
        deployment.</p>
    </div>
    <div class="quickstart-grid">
      <div class="command-card">
        <span class="card-label">Terminal</span>
        <pre><code>npx create-gordon-app my-api
cd my-api
npm install
npm run dev</code></pre>
        <p>Open <code>http://localhost:3000</code> to try your app.</p>
      </div>
      <div class="requirements-card">
        <h3>What you need</h3>
        <ul>
          <li><strong>Node.js 20+</strong> to run the GordonJS CLI and development scripts.</li>
          <li><strong>Go 1.26+</strong> to build a native executable.</li>
          <li>No separate Gun installation: the compiler is bundled with the SDK.</li>
        </ul>
        <p>
          You do not need to write Go code. Install Go because GordonJS uses
          the Go toolchain during a native build.
        </p>
      </div>
    </div>
  </section>

  <section id="how-it-works" class="section">
    <div class="section-heading">
      <p class="eyebrow">One familiar workflow</p>
      <h2>Develop in JS. Build with Go.</h2>
    </div>
    <div class="steps-grid">
      <article class="step-card">
        <span class="step-number">01</span>
        <h3>Write your app</h3>
        <p>Use <code>server.js</code> or <code>server.ts</code> with the GordonJS HTTP API.</p>
      </article>
      <article class="step-card">
        <span class="step-number">02</span>
        <h3>Iterate locally</h3>
        <p><code>npm run dev</code> invokes the project’s locally installed GordonJS CLI, which runs the app using Node.js and TSX.</p>
      </article>
      <article class="step-card">
        <span class="step-number">03</span>
        <h3>Build for deployment</h3>
        <p><code>npm run build</code> invokes the local CLI and uses the bundled Gun compiler and Go toolchain to create a native executable.</p>
      </article>
    </div>
    <div class="code-example">
      <div class="code-heading">
        <span>Your <code>server.ts</code></span>
        <span>JavaScript or TypeScript</span>
      </div>
      <pre><code>{serverExample}</code></pre>
      <div class="build-commands">
        <code>npm run build</code>
        <span>builds the executable</span>
        <code>npm start</code>
        <span>runs the build</span>
      </div>
    </div>
  </section>

  <section id="production-performance" class="section">
    <div class="section-heading">
      <p class="eyebrow">Production builds</p>
      <h2>What can Go change for performance?</h2>
      <p>
        Development runs your app with Node.js and TSX. A production build
        compiles the supported JavaScript or TypeScript into a native
        Go-powered executable, which runs without Node.js or TSX.
      </p>
    </div>
    <div class="steps-grid">
      <article class="step-card">
        <h3>Native execution</h3>
        <p>
          Compiled code can avoid JavaScript engine overhead. This may help
          startup time and CPU use when application work is the bottleneck.
        </p>
      </article>
      <article class="step-card">
        <h3>Not every app gets faster</h3>
        <p>
          Results depend on the workload. An API waiting on a database or
          network may see little change, and GordonJS supports a limited
          JavaScript and TypeScript subset.
        </p>
      </article>
      <article class="step-card">
        <h3>Measure your workload</h3>
        <p>
          Compare equivalent production workloads and track throughput,
          p95/p99 latency, startup time, CPU, and memory before drawing
          conclusions.
        </p>
      </article>
    </div>
    <p class="fine-print">
      GordonJS does not promise a fixed speedup. “Optimized” is a project goal;
      reliable performance claims require repeatable benchmarks.
    </p>
  </section>

  <section id="naming" class="section naming-section">
    <div class="section-heading">
      <p class="eyebrow">Project naming</p>
      <h2>One framework, clear tools</h2>
    </div>
    <dl class="naming-list">
      <div><dt>Framework</dt><dd>GordonJS</dd></div>
      <div><dt>CLI command</dt><dd><code>gordon</code></dd></div>
      <div><dt>App generator</dt><dd><code>create-gordon-app</code></dd></div>
      <div><dt>npm SDK package</dt><dd><code>@manojgowdain/gordonjs</code></dd></div>
      <div><dt>Documentation</dt><dd><a href="https://gordonjs.js.org">gordonjs.js.org</a></dd></div>
      <div><dt>GitHub</dt><dd><a href="https://github.com/manojgowdain/gordonjs">manojgowdain/gordonjs</a></dd></div>
    </dl>
  </section>

</main>

<footer>
  <a class="brand" href="#top"><span class="brand-mark">G</span> GordonJS</a>
  <span>JavaScript &amp; TypeScript development, Go-powered builds.</span>
  <a href="https://github.com/manojgowdain/gordonjs">GitHub</a>
</footer>

<style>
  header,
  main,
  footer {
    width: min(100% - 2.5rem, 1080px);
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
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    color: #fff;
    font-size: 1.1rem;
    font-weight: 750;
    text-decoration: none;
  }

  .brand-mark {
    display: grid;
    width: 2rem;
    height: 2rem;
    place-items: center;
    border-radius: 0.65rem;
    background: linear-gradient(135deg, #85a3ff, #7a68ff);
    color: #09101f;
  }

  nav {
    display: flex;
    gap: 1.4rem;
  }

  nav a,
  footer,
  .fine-print {
    color: #aab5cb;
  }

  nav a,
  footer a {
    text-decoration: none;
  }

  nav a:hover,
  footer a:hover {
    color: #fff;
  }

  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1.3fr) minmax(260px, 0.7fr);
    align-items: center;
    gap: 3rem;
    padding: 6rem 0 5rem;
  }

  .eyebrow {
    margin: 0 0 0.8rem;
    color: #9aafff;
    font-size: 0.78rem;
    font-weight: 750;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  h1,
  h2,
  h3,
  p {
    margin-top: 0;
  }

  h1 {
    max-width: 760px;
    margin-bottom: 1.2rem;
    font-size: clamp(2.7rem, 7vw, 5rem);
    line-height: 1.04;
    letter-spacing: -0.055em;
  }

  h1 span {
    color: #9aafff;
  }

  h2 {
    margin-bottom: 0.8rem;
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    line-height: 1.15;
    letter-spacing: -0.035em;
  }

  h3 {
    margin-bottom: 0.55rem;
    font-size: 1.08rem;
  }

  .hero-description,
  .section-heading > p:last-child {
    max-width: 690px;
    color: #b6c0d4;
    font-size: 1.08rem;
    line-height: 1.75;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin: 1.6rem 0 1.2rem;
  }

  .button {
    display: inline-flex;
    min-height: 44px;
    align-items: center;
    justify-content: center;
    padding: 0.65rem 1rem;
    border: 1px solid #3c4761;
    border-radius: 0.55rem;
    color: #f7f8ff;
    font-weight: 700;
    text-decoration: none;
  }

  .button.primary {
    border-color: #9aafff;
    background: #9aafff;
    color: #09101f;
  }

  .button.secondary {
    background: #121a2d;
  }

  .hero-note,
  .fine-print {
    color: #95a1b9;
    font-size: 0.9rem;
  }

  .hero-flow,
  .command-card,
  .requirements-card,
  .meaning-card,
  .step-card,
  .code-example {
    border: 1px solid #29334c;
    border-radius: 0.85rem;
    background: #11182a;
  }

  .hero-flow {
    padding: 1.4rem;
    box-shadow: 0 24px 80px #0004;
  }

  .flow-label,
  .card-label {
    display: block;
    margin-bottom: 1rem;
    color: #94a1ba;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .flow-step {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.8rem;
    border: 1px solid #29334c;
    border-radius: 0.6rem;
    background: #0c1323;
  }

  .flow-step b,
  .step-number {
    color: #9aafff;
    font-size: 0.8rem;
  }

  .flow-step.output {
    border-color: #4a6278;
    background: #102125;
  }

  .flow-arrow {
    padding: 0.3rem 0;
    color: #73809a;
    text-align: center;
  }

  .section {
    padding: 4.2rem 0;
    border-top: 1px solid #252d43;
  }

  .section-heading {
    max-width: 760px;
    margin-bottom: 1.8rem;
  }

  .meaning-grid,
  .steps-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.85rem;
  }

  .meaning-card,
  .step-card {
    padding: 1.2rem;
  }

  .meaning-card > span {
    display: inline-block;
    margin-bottom: 1.1rem;
    color: #9aafff;
    font-size: 1.45rem;
    font-weight: 800;
    letter-spacing: -0.04em;
  }

  .meaning-card p,
  .step-card p,
  .requirements-card p,
  .command-card p {
    margin-bottom: 0;
    color: #aeb9ce;
    line-height: 1.65;
  }

  .fine-print {
    margin: 1rem 0 0;
  }

  .quickstart-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(280px, 0.9fr);
    gap: 1rem;
  }

  .command-card,
  .requirements-card {
    padding: 1.4rem;
  }

  .requirements-card ul {
    display: grid;
    gap: 0.65rem;
    padding-left: 1.2rem;
    color: #b6c0d4;
    line-height: 1.6;
  }

  pre {
    max-width: 100%;
    margin: 0 0 1rem;
    padding: 1.2rem;
    overflow-x: auto;
    border: 1px solid #29334c;
    border-radius: 0.65rem;
    background: #0a1020;
    color: #dce5ff;
    line-height: 1.65;
  }

  code {
    color: #c4d2ff;
    font-family: "Cascadia Code", "SFMono-Regular", Consolas, monospace;
    font-size: 0.92em;
  }

  .steps-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-bottom: 1rem;
  }

  .step-number {
    display: inline-block;
    margin-bottom: 1rem;
    font-weight: 800;
  }

  .code-example {
    overflow: hidden;
  }

  .code-heading {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 1rem 1.2rem;
    border-bottom: 1px solid #29334c;
    color: #aab5cb;
    font-size: 0.9rem;
  }

  .code-heading > span:first-child {
    color: #fff;
  }

  .code-example pre {
    margin: 0;
    border: 0;
    border-radius: 0;
  }

  .build-commands {
    display: grid;
    grid-template-columns: auto 1fr auto 1fr;
    gap: 0.6rem 1rem;
    align-items: center;
    padding: 1rem 1.2rem;
    border-top: 1px solid #29334c;
    color: #aab5cb;
    font-size: 0.9rem;
  }

  .naming-section {
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(320px, 1.2fr);
    gap: 2rem;
  }

  .naming-list {
    margin: 0;
    border: 1px solid #29334c;
    border-radius: 0.8rem;
    background: #11182a;
  }

  .naming-list > div {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.85rem 1rem;
    border-bottom: 1px solid #29334c;
  }

  .naming-list > div:last-child {
    border-bottom: 0;
  }

  .naming-list dt {
    color: #95a1b9;
  }

  .naming-list dd {
    margin: 0;
    text-align: right;
  }

  footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.5rem 0 2.5rem;
    border-top: 1px solid #252d43;
    font-size: 0.9rem;
  }

  @media (max-width: 780px) {
    .hero {
      grid-template-columns: 1fr;
      gap: 2rem;
      padding-top: 4.5rem;
    }

    .hero-flow {
      max-width: 520px;
    }

    .meaning-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .quickstart-grid,
    .naming-section {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 600px) {
    header {
      align-items: flex-start;
      flex-direction: column;
      gap: 1rem;
      padding: 1rem 0;
    }

    nav {
      flex-wrap: wrap;
      gap: 0.8rem 1rem;
      font-size: 0.9rem;
    }

    .steps-grid {
      grid-template-columns: 1fr;
    }

    .section {
      padding: 3rem 0;
    }

    .build-commands {
      grid-template-columns: 1fr;
      gap: 0.35rem;
    }

    .naming-list > div {
      flex-direction: column;
      gap: 0.25rem;
    }

    .naming-list dd {
      text-align: left;
    }

    footer {
      align-items: flex-start;
      flex-direction: column;
    }
  }
</style>
