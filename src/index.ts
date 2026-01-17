import express from "express";
import Routes from "./routes/index.js";
import Middlewares from "./routes/middleware.js";
import MongoDb from "./utils/db.js";
import { kafka } from "./utils/index.js";

const app = express();

(async () => {
  try {
    await kafka.start();
  } catch (error) {
    console.log(error);
  }
})();

Middlewares(app);
Routes(app);

const PORT = process.env.PORT || 3000;

(async () => {
  await MongoDb();
  app.listen(PORT, () => {
    console.log(`\n\n\n=====Server running on port ${PORT}======`);
  });
})();
