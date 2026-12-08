import express from "express";
const app = express();
app.use(express.json());
let users = [
    { id: 1, name: "Manoj", email: "manoj@example.com" }
];
app.get("/", (_req, res) => {
    res.json({ message: "Express API is running" });
});
app.get("/users", (_req, res) => {
    res.json(users);
});
app.get("/users/:id", (req, res) => {
    const user = users.find((item) => item.id === Number(req.params.id));
    if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
    }
    res.json(user);
});
app.post("/users", (req, res) => {
    const { name, email } = req.body;
    const user = { id: Date.now(), name, email };
    users.push(user);
    res.status(201).json(user);
});
app.put("/users/:id", (req, res) => {
    const user = users.find((item) => item.id === Number(req.params.id));
    if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
    }
    user.name = req.body.name ?? user.name;
    user.email = req.body.email ?? user.email;
    res.json(user);
});
app.delete("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    users = users.filter((item) => item.id !== id);
    res.json({ message: "User deleted" });
});
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
//# sourceMappingURL=server.js.map