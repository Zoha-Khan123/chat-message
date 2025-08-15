import express from "express";
import {
  signup,
  login,
  users,
  getUser,
  updateUser,
} from "../controllers/auth.controller.js";
const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/", users);
router.get("/:id", getUser);
router.put("/:id", updateUser);
// router.get("/profile", requireSignIn , profile)

export default router;
