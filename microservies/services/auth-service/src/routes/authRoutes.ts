import { Router } from "express";
import { loginUser } from "../controllers/authController";

const router = Router();

router.get("/auth/login", loginUser);

export default router;
