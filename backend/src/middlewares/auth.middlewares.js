import { notFoundError, unauthorizedError } from "../utils/api-error.js";

export const isAuth = async (req, _res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return unauthorizedError("Authorization header missing or invalid");
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, ENV_CONFIG.JWT_SECRET);
    req.user = decoded;

    const user = await UserModel.findById(req.user.id);

    if (!user) {
      return notFoundError("User not found");
    }

    next();
  } catch (err) {
    return unauthorizedError("Invalid or expired token");
  }
};

export const isDriver = (req, _res, next) => {
  if (req.user.role !== "driver") {
    return unauthorizedError("Access denied: Driver role required");
  }
  next();
};
