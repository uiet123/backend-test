import { Request, Response } from "express";
import {
  fetchAuthLogin,
  fetchUsers,
  getGatewayInfo,
} from "../services/gatewayService";

export function getHealth(_req: Request, res: Response) {
  res.json(getGatewayInfo());
}

export async function proxyAuthLogin(_req: Request, res: Response) {
  try {
    const result = await fetchAuthLogin();
    res.status(result.status).json(result.data);
  } catch (_error) {
    res.status(500).json({ error: "Auth service is down" });
  }
}

export async function proxyUsers(_req: Request, res: Response) {
  try {
    const result = await fetchUsers();
    res.status(result.status).json(result.data);
  } catch (_error) {
    res.status(500).json({ error: "User service is down" });
  }
}
