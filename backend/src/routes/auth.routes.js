import { Router } from "express";
import {
  getUserProfile,
  login,
  signUp,
} from "../controllers/user.controller.js";
import { isAuth } from "../middlewares/auth.middlewares.js";

const authRouter = Router();

authRouter.post("/login", login);

authRouter.post("/sign-up", signUp);

authRouter.get("/me", isAuth, getUserProfile);

export default authRouter;
