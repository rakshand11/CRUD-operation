import type { Request, Response } from "express";
import { signinBody, signupBody, updateBody } from "../zod/user.js";
import { userModel } from "../model/user.model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { userMiddleware } from "../middleware/middleware.js";

export const userController = async (req: Request, res: Response) => {
    try {
        const { success, data, error } = signupBody.safeParse(req.body)
        if (!success) {
            res.status(401).json({
                msg: "Invalid Input",
                error: error.format()
            })
            return
        }
        const { firstName, lastName, email, password } = data
        const userAlreadyExist = await userModel.findOne({
            email: email
        })
        if (userAlreadyExist) {
            res.status(400).json({
                msg: "User Already Exist"
            })
        }
        const hashPassword = await bcrypt.hash(password, 10)

        const user = await userModel.create({
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: hashPassword
        })
        res.status(200).json({
            msg: "Signed Up Successfullyy",
            user
        })
        return

    } catch (error) {
        res.status(500).json({
            msg: "Internal Error"
        })
    }
}

export const signinController = async (req: Request, res: Response) => {
    try {
        const { success, data, error } = signinBody.safeParse(req.body)
        if (!success) {
            res.status(401).json({
                msg: "Invalid Input",
            })
            return
        }
        const userExist = await userModel.findOne({
            email: data.email
        })
        if (!userExist) {
            res.status(401).json({
                msg: "Invalid Input"
            })
            return
        }
        const passwordValidation = await bcrypt.compare(
            data.password,
            userExist.password
        )
        if (!passwordValidation) {
            res.status(401).json({
                msg: "Enter Correct Password"
            })
            return
        }
        const userId = userExist._id
        const token = jwt.sign({ userId }, userMiddleware, { expiresIn: "30d" })

        res.status(200).json({
            msg: "Signined In Successfully",
            token
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error"
        })
    }
}

export const getUserController = async (req: Request, res: Response) => {
    try {
        const user = await userModel.findById(req.userId).select("-password")
        if (!user) {
            res.status(401).json({
                msg: "Invalid user"
            })
        }
        res.status(200).json({
            user
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal server error"
        })
    }
}

export const updateUser = async (req: Request, res: Response) => {
    try {


        const { success, data, error } = updateBody.safeParse(req.body)
        if (!success) {
            res.status(401).json({
                msg: "Invalid Input",
                error: error.format()
            })
            return
        }
        const updatedUser = await userModel.findByIdAndUpdate(
            req.userId,
            data,
            { new: true }
        ).select("-password")
        if (!updatedUser) {
            res.status(401).json({
                msg: "User not found"
            })
            return
        }
        res.status(200).json({
            msg: "User updated successfully",
            updatedUser
        })

        return
    } catch (error) {
        res.status(500).json({
            msg: "Internal server error"
        })
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    try {


        const deletedUser = await userModel.findByIdAndDelete(
            req.userId
        )
        if (!deletedUser) {
            res.status(401).json({
                msg: "User not found"
            })
            return
        }
        res.status(201).json({
            msg: "User deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            msg: "Internal server error"
        })
    }
}