import app from "./app";

const PORT = Number(process.env.USER_PORT ?? 4002);

app.listen(PORT, () => {
  console.log(`User Service running on http://localhost:${PORT}`);
});
