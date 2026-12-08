import cors from "cors";
import { createApp, sendJson } from "@manojgowdain/gordonjs";

const app = createApp();
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));

let users = [
  { id: 1, name: "Manoj", email: "manoj@example.com" }
];

app.get("/", (_request, response) => {
  sendJson(response, 200, { message: "GordonJS Go-powered server" });
});

app.get("/health", (_request, response) => {
  sendJson(response, 200, { status: "ok" });
});

app.get("/users", (_request, response) => {
  sendJson(response, 200, users);
});

app.post("/users", (request, response) => {
  const user = {
    id: Date.now(),
    name: request.body.name,
    email: request.body.email
  };
  users.push(user);
  sendJson(response, 201, user);
});

app.listen(3000, () => {
  console.log("GordonJS listening on http://localhost:3000");
});
