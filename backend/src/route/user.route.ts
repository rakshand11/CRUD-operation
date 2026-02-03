import { Router } from "express";
import { deleteUser, getUserController, signinController, updateUser, userController } from "../controller/user.controller.js";
import { middleware } from "../middleware/middleware.js";

export const userRouter: Router = Router()

userRouter.post("/signup", userController)
userRouter.post("/signin", signinController)
userRouter.get("/get", middleware, getUserController)
userRouter.put("/update", middleware, updateUser)
userRouter.delete("/delete", middleware, deleteUser)