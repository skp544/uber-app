import UserModel from "../models/user.model.js";
import { jwt } from "../utils/jwt.js";
import { notFoundError, unauthorizedError } from "../utils/api-error.js";

export const isAuth = async (req, _res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw unauthorizedError("Authorization header missing or invalid");
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token);
    req.user = decoded;

    const user = await UserModel.findById(req.user.id);

    if (!user) {
      throw notFoundError("User not found");
    }

    next();
  } catch (err) {
    throw unauthorizedError("Invalid or expired token");
  }
};

export const isPassenger = (req, _res, next) => {
  if (req.user.role !== "passenger") {
    throw unauthorizedError("Access Denied");
  }

  next();
};

export const isDriver = (req, _res, next) => {
  if (req.user.role !== "driver") {
    throw unauthorizedError("Access denied");
  }
  next();
};
