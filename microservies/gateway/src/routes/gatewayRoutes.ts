import { Router } from "express";
import {
  getHealth,
  proxyAuthLogin,
  proxyUsers,
} from "../controllers/gatewayController";

const router = Router();

router.get("/", getHealth);
router.get("/auth/login", proxyAuthLogin);
router.get("/users", proxyUsers);

export default router;
