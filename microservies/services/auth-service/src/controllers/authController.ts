import { Request, Response } from "express";
import { login } from "../services/authService";

export async function loginUser(_req: Request, res: Response) {
  try {
    const result = await login();
    res.json(result);
  } catch (_error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
}
