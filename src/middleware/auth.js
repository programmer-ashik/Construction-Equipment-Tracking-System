import jwt from "jsonwebtoken";
import STATUS_CODES from "../constants/statusCodes.js";
import { ROLE_PERMISSIONS } from "../constants/roles.js";
import { config } from "../config/env.js";
import { userRepository } from "../api/v1/user/userRepository.js";

const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(STATUS_CODES.UNAUTHORIZED).json({
        success: false,
        message: "Not authorized to access this route",
      });
    }

    const decoded = jwt.verify(token, config.jwtSecret);
    const user = await userRepository.findById(decoded.id);
    if (!user) {
      return res.status(STATUS_CODES.UNAUTHORIZED).json({
        success: false,
        message: "User no longer exists",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(STATUS_CODES.UNAUTHORIZED).json({
      success: false,
      message: "Not authorized to access this route",
    });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(STATUS_CODES.FORBIDDEN).json({
        success: false,
        message: `User role ${req.user.role} is not authorized to access this route`,
      });
    }
    next();
  };
};

const checkPermission = (permission) => {
  return (req, res, next) => {
    const userRole = req.user.role;
    const permissions = ROLE_PERMISSIONS[userRole];

    if (permissions.includes("*") || permissions.includes(permission)) {
      next();
    } else {
      return res.status(STATUS_CODES.FORBIDDEN).json({
        success: false,
        message: `You don't have permission to perform this action`,
      });
    }
  };
};

export { protect, authorize, checkPermission };
