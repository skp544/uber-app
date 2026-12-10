import UserModel from "../models/user.model.js";

export const userRepository = {
  findById: (id) => UserModel.findById(id).select("-password"),

  findByEmail: (email) => UserModel.findOne({ email }).select("-password"),

  // login needs the hash for comparePassword
  findByEmailWithPassword: (email) => UserModel.findOne({ email }),

  create: (userData) => UserModel.create(userData),

  updateLocation: (driverId, location) =>
    UserModel.findByIdAndUpdate(driverId, { location }, { new: true }),
};
