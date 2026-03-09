import { Request, Response } from "express";
import { listUsers } from "../services/userService";

export function getUsers(_req: Request, res: Response) {
  res.json({
    service: "user-service",
    users: listUsers(),
  });
}
