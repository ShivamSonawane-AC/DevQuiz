
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { getUserByEmail, createUser } from "../models/userModel.js";

// Register user
export async function register(req, res) {
    try {
        const { name, password, email } = req.body;

        if (!name || !password || !email) {
            return res.status(400).json({
                message: "Please provide name, password and email"
            });
        }

        // Everyone who registers gets a student account
        const hashedPassword = await bcrypt.hash(password, 10);

        await createUser(name, hashedPassword, email, "student");

        return res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        console.log(error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Username or email already exists"
            });
        }

        return res.status(500).json({
            message: "Unable to register user"
        });
    }
}

// Login user
export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await getUserByEmail(email);

        if (!user || !await bcrypt.compare(password, user.password)) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                name: user.name,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            role: user.role,
            name: user.name
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Unable to login"
        });
    }
}
