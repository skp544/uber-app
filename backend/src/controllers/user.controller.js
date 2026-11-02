import UserModel from "../models/user.model";

export const signUp = async (req, res) => {
  const { name, email, password, role, phone } = req.body;

  const existingUser = await UserModel.findOne({
    email,
  });

  if (existingUser) {
    badRequestError("Email already exists");
  }

  const newUser = await UserModel.create({
    name,
    email,
    password,
    role,
    phone,
  });

  successResponse({ res, message, statusCode: 201, data: newUser });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await UserModel.findOne({ email });

  if (!user) notFoundError("User not found");

  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) unauthorizedError("Invalid password");

  const { password: userPassword, ...userData } = user;

  successResponse({ res, message: "Login successful", data: userData });
};
