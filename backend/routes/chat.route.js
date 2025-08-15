import express from "express";
import { chatMessages , showMessages , getUsersWithLastMessage } from "../controllers/chat.controller.js";
const router = express.Router();

router.post("/", chatMessages);
router.get("/:id", showMessages);
router.get("/user-with-last-message/:id", getUsersWithLastMessage);

export default router;
