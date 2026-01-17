import { Application } from "express";
import User from "../modules/user/index.js";

export default (app: Application) => {
  app.use(`/user`, User);

  app.get(`/healthz`, (req, res) => {
    return res.status(200).json({
      success: true,
      message: `${process.env.SERVICE_NAME} is up and running`,
    });
  });

  app.use((err, req, res, next) => {
    if (err)
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    else next();
  });

  app.use((req, res) => {
    return res.status(404).json({
      success: false,
      message: "Route not found",
    });
  });
};
