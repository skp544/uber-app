import { successResponse } from "../utils/api-response.js";
import {
  loginService,
  meService,
  signupService,
} from "../services/user.services.js";

export const signUp = async (req, res) => {
  const userData = await signupService(req.body);

  successResponse({
    res,
    message: "User created successfully",
    statusCode: 201,
    data: { ...userData },
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const token = await loginService({ email, password });

  successResponse({
    res,
    message: "Login successful",
    data: { token },
  });
};

export const getUserProfile = async (req, res) => {
  const userId = req.user.id;

  const user = await meService(userId);

  successResponse({ res, message: "User profile fetched", data: user });
};
