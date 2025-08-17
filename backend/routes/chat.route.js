import express from "express";
import { chatMessages , showMessages , getUsersWithLastMessage , statusCheck } from "../controllers/chat.controller.js";
import { requireSignIn } from "../middlewares/authMiddleware.js";
const router = express.Router();

router.post("/", chatMessages);
router.get("/:id", showMessages);
router.get("/user-with-last-message/:id", getUsersWithLastMessage);
router.get("/:id/status", requireSignIn , statusCheck);


export default router;
