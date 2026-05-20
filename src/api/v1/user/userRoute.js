import express from "express";
import { authorize, protect } from "../../../middleware/auth.js";
import userController from "./userController.js";
import { ROLES } from "../../../constants/roles.js";
const router = express.Router();

router.use(protect);
router.use(authorize(ROLES.ADMIN));
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);
router.patch("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

export default router;
