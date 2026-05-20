import { userRepository } from "./userRepository.js";
import STATUS_CODES from "../../../constants/statusCodes.js";

class UserController {
  async getAllUsers(req, res, next) {
    try {
      const { page = 1, limit = 10, role, isActive } = req.query;
      const filters = {};
      if (role) filters.role = role;
      if (isActive) filters.isActive = isActive === "true";
      console.log(req.query);
      const result = await userRepository.findAll(
        filters,
        parseInt(page),
        parseInt(limit)
      );
      res.status(STATUS_CODES.OK).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req, res, next) {
    try {
      const user = await userRepository.findById(req.params.id);
      if (!user) {
        return res.status(STATUS_CODES.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }
      res.status(STATUS_CODES.OK).json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateUser(req, res, next) {
    try {
      const { name, email, role, isActive } = req.body;
      const updateData = { name, email, role, isActive };

      const user = await userRepository.update(req.params.id, updateData);
      if (!user) {
        return res.status(STATUS_CODES.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }
      res.status(STATUS_CODES.OK).json({
        success: true,
        message: "User updated successfully",
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteUser(req, res, next) {
    try {
      const user = await userRepository.delete(req.params.id);
      if (!user) {
        return res.status(STATUS_CODES.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }
      res.status(STATUS_CODES.OK).json({
        success: true,
        message: "User deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}
const userController = new UserController();
export default userController;
