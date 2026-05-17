import { config } from "./config/env.js";
import { createApplication } from "./create-app.js";
import connectDb from "./loaders/mongoose.loader.js";
import http from "http";
import { configDotenv } from "dotenv";
configDotenv({ path: "./.env" });
async function bootstrap() {
  console.log("🚀 Starting Application Bootstrap Process...");
  // connection db
  await connectDb();
  // create-app
  const app = createApplication();
  //   making http server for websocket and socket.io
  const server = http.createServer(app);
  // port configer
  // app listen
  const port = config.port;
  server.listen(port, () => {
    console.log(
      `Server is Runingﮩ٨ـon port:${port} ▄︻デ══━一💥 [Mode: ${config.env}]`
    );
  });
}
bootstrap().catch((error) => {
  console.error("💥 Fatal Startup Error occurred!", error);
  process.exit(1);
});
