import express from "express";
import { protect } from "../../../middleware/auth.js";
import authController from "./authController.js";
const router = express.Router();
router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/me", protect, authController.getMe);

export default router;
