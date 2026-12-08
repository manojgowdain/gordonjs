import assert from "node:assert/strict";
import { once } from "node:events";
import { createApp, sendJson } from "../sdk/index.js";
import { test } from "node:test";

async function withServer(app, callback) {
  const server = app.listen(0);
  await once(server, "listening");
  const address = server.address();

  try {
    await callback(`http://127.0.0.1:${address.port}`);
  } finally {
    const closed = new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
    server.closeAllConnections();
    await closed;
  }
}

test("SDK handles JSON routes, middleware, and query strings", async () => {
  const app = createApp();
  let middlewareCalls = 0;

  app.use((_request, _response, next) => {
    middlewareCalls += 1;
    next();
  });
  app.get("/health", (_request, response) => {
    sendJson(response, 200, { status: "ok" });
  });
  app.post("/echo", (request, response) => {
    sendJson(response, 201, request.body);
  });

  await withServer(app, async (baseUrl) => {
    const health = await fetch(`${baseUrl}/health?source=test`);
    assert.equal(health.status, 200);
    assert.match(health.headers.get("content-type"), /application\/json/);
    assert.deepEqual(await health.json(), { status: "ok" });

    const echo = await fetch(`${baseUrl}/echo`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: "hello" })
    });
    assert.equal(echo.status, 201);
    assert.deepEqual(await echo.json(), { message: "hello" });
    assert.equal(middlewareCalls, 2);
  });
});

test("SDK returns JSON errors for invalid bodies and unknown routes", async () => {
  const app = createApp();
  app.post("/echo", (_request, response) => {
    sendJson(response, 200, { unexpected: true });
  });

  await withServer(app, async (baseUrl) => {
    const invalidBody = await fetch(`${baseUrl}/echo`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{"
    });
    assert.equal(invalidBody.status, 400);
    assert.deepEqual(await invalidBody.json(), { message: "Invalid JSON body" });

    const missingRoute = await fetch(`${baseUrl}/missing`);
    assert.equal(missingRoute.status, 404);
    assert.deepEqual(await missingRoute.json(), { message: "Not found" });
  });
});
