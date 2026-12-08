import { createApp, sendJson } from "@manojgowdain/gordonjs";

const app = createApp();

app.get("/", (_request, response) => {
  sendJson(response, 200, { message: "Hello from GordonJS" });
});

app.get("/health", (_request, response) => {
  sendJson(response, 200, { status: "ok" });
});

app.listen(3000, () => {
  console.log("GordonJS listening on http://localhost:3000");
});
