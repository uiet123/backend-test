import app from "./app";
import { connectDatabase } from "./config/prisma";

const PORT = Number(process.env.AUTH_PORT ?? 4001);

async function startServer() {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`Auth Service running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to database", error);
    process.exit(1);
  }
}

void startServer();
