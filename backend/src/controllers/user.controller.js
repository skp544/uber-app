import UserModel from "../models/user.model.js";
import { jwt } from "../utils/jwt.js";
import {
  badRequestError,
  notFoundError,
  unauthorizedError,
} from "../utils/api-error.js";
import { successResponse } from "../utils/api-response.js";

export const signUp = async (req, res) => {
  const { name, email, password, role, phone } = req.body;

  const existingUser = await UserModel.findOne({
    email,
  });

  if (existingUser) {
    throw badRequestError("Email already exists");
  }

  const newUser = await UserModel.create({
    name,
    email,
    password,
    role,
    phone,
  });

  successResponse({
    res,
    message: "User created successfully",
    statusCode: 201,
    data: { ...newUser.toObject(), password: undefined },
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await UserModel.findOne({ email });

  if (!user) throw notFoundError("User not found");

  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) throw unauthorizedError("Invalid password");

  const { password: _pw, ...userData } = user.toObject();

  const jwtPayload = {
    id: user._id,
    email: user.email,
    role: user.role,
  };

  const token = jwt.sign(jwtPayload);

  successResponse({
    res,
    message: "Login successful",
    data: { user: userData, token },
  });
};

export const getUserProfile = async (req, res) => {
  const userId = req.user.id;

  const user = await UserModel.findById(userId).select("-password");

  if (!user) throw notFoundError("User not found");

  successResponse({ res, message: "User profile fetched", data: user });
};
