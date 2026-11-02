import UserModel from "../models/user.model.js";

export const userRepository = {
  findById: (id) => UserModel.findById(id).select("-password"),

  findByEmail: (email) => UserModel.findOne({ email }).select("-password"),

  create: (userData) => UserModel.create(userData),
};
