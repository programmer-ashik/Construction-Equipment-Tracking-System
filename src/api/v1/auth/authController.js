import jwt from "jsonwebtoken";
import STATUS_CODES from "../../../constants/statusCodes.js";
import { userRepository } from "../user/userRepository.js";
import { config } from "../../../config/env.js";

const generateToken = (id) => {
  return jwt.sign({ id }, config.jwtSecret, {
    expiresIn: config.jwtExpire,
  });
};

class AuthController {
  async register(req, res, next) {
    try {
      const { name, email, password, role } = req.body;

      // Check if user exists
      const userExists = await userRepository.findByEmail(email);
      if (userExists) {
        return res.status(STATUS_CODES.BAD_REQUEST).json({
          success: false,
          message: "User already exists",
        });
      }

      // Create user
      const user = await userRepository.create({
        name,
        email,
        password,
        role: role || "viewer",
      });

      const token = generateToken(user._id);

      res.status(STATUS_CODES.CREATED).json({
        success: true,
        token,
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      console.log(req.body);
      const { email, password } = req.body;
      // Check for user
      const user = await userRepository.findByEmail(email);
      if (!user) {
        return res.status(STATUS_CODES.UNAUTHORIZED).json({
          success: false,
          message: "Invalid credentials",
        });
      }

      // Check password
      const isPasswordMatch = await user.comparePassword(password);
      if (!isPasswordMatch) {
        return res.status(STATUS_CODES.UNAUTHORIZED).json({
          success: false,
          message: "Invalid credentials",
        });
      }

      // Update last login
      await userRepository.update(user._id, { lastLogin: new Date() });

      const token = generateToken(user._id);

      res.status(STATUS_CODES.OK).json({
        success: true,
        token,
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getMe(req, res, next) {
    try {
      const user = await userRepository.findById(req.user.id);
      res.status(STATUS_CODES.OK).json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }
}

const authController = new AuthController();
export default authController;
