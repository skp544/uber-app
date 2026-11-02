import { userRepository } from "../repositories/user.repository.js";
import {
  badRequestError,
  unauthorizedError,
  notFoundError,
} from "../utils/api-error.js";
import { jwt } from "../utils/jwt.js";

export const signupService = async (userData) => {
  const existingUser = await userRepository.findByEmail(userData.email);

  if (existingUser) {
    throw badRequestError("Email already exists");
  }

  const newUser = await userRepository.create(userData);

  const { password: _pw, ...safeUser } = newUser.toObject();

  return safeUser;
};

export const loginService = async (userData) => {
  const user = await userRepository.findByEmailWithPassword(userData.email);

  if (!user) throw notFoundError("User not found");

  const isPasswordValid = await user.comparePassword(userData.password);

  if (!isPasswordValid) throw unauthorizedError("Invalid password");

  const jwtPayload = {
    id: user._id,
    email: user.email,
    role: user.role,
  };

  const token = jwt.sign(jwtPayload);

  return token;
};

export const meService = async (userId) => {
  const user = await userRepository.findById(userId);

  if (!user) throw notFoundError("User not found");

  return user;
};
