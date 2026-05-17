import express from "express";
import { corsSetting } from "./config/cors.config.js";

export const createApplication = () => {
  const app = express();
  app.use(corsSetting);
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  //   for check health
  app.get("/health", (req, res) => {
    res.status(200).json({ status: "OK", timestamp: new Date() });
  });
  return app;
};
