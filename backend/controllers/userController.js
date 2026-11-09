
import { getAllUsers } from "../models/userModel.js";

export async function fetchAllUsers(req, res) {
  try {
    const users = await getAllUsers();
    res.status(200).json(users);
  } catch {
    res.status(500).json({ message: "Unable to fetch users" });
  }
}
