import { Hono } from "hono";

const app = new Hono();

app.get("/api/health", (c) => {
  return c.json({ message: "ok" });
});

export default app;
