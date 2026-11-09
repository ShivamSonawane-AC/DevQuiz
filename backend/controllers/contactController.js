
import pool from "../config/db.js";

export async function sendMessage(req, res) {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                message: "Please fill all fields!"
            });
        }

        if (!email.includes("@") || !email.includes(".")) {
            return res.status(400).json({
                message: "Enter a valid email address."
            });
        }

        await pool.execute(
            `INSERT INTO contact_messages (name, email, message)
             VALUES (?, ?, ?)`,
            [name.trim(), email.trim(), message.trim()]
        );

        res.status(201).json({
            message: "Message sent successfully! Even bugs need feedback 😄"
        });

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong!",
            error: error.message
        });
    }
}
