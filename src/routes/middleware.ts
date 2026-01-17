import compression from "compression";
import { Application, json, urlencoded } from "express";
import helmet from "helmet";
import cors from "cors";
import { logger } from "@ineptai/utils";

export default (app: Application) => {
  app.use(json());
  app.use(urlencoded({ extended: true }));

  if (process.env.NODE_ENV === "prod") {
    app.use(helmet());
    app.use(compression());
  }

  app.use(cors());

  if (process.env.NODE_ENV !== "prod") {
    app.use((req, res, next) => {
      logger.info(`${req.method} >> ${req.get("HOST")}${req.originalUrl}`);
      if (["POST", "PUT", "PATCH"].includes(req.method))
        logger.info("========Request body==========\n", req.body);
      if (
        ["GET", "DELETE"].includes(req.method) &&
        Object.keys(req.params).length > 0
      )
        logger.info("========Request params==========\n", req.params);

      if (req.method === "GET" && Object.keys(req.query).length > 0)
        logger.info("========Request query string==========\n", req.query);
      logger.info("====Auth token====\n", req.headers);

      next();
    });
  }
};
