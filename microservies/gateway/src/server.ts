import app from "./app";

const PORT = Number(process.env.GATEWAY_PORT ?? 4000);

app.listen(PORT, () => {
  console.log(`API Gateway running on http://localhost:${PORT}`);
});
