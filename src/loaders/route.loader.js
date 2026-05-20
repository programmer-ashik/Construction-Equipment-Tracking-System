import { Router } from "express";
import authRouter from "../api/v1/auth/authRoute.js";
import usersRouter from "../api/v1/user/userRoute.js";
export const setupRoutes = (app) => {
  const api = Router();
  app.use("/api/v1", api);
  api.use("/auth", authRouter);
  api.use("/users", usersRouter);
};
