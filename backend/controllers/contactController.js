
import pool from "../config/db.js";

export async function sendMessage(req, res) {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "Please fill all fields" });
  }

  if (!email.includes("@") || !email.includes(".")) {
    return res.status(400).json({ message: "Enter a valid email" });
  }

  try {
    await pool.execute(
      "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)",
      [name.trim(), email.trim(), message.trim()]
    );

    res.status(201).json({ message: "Message sent successfully" });
  } catch {
    res.status(500).json({ message: "Unable to send message" });
  }
}
