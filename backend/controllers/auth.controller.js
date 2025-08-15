import User from "../models/User.js";
import { comparePassword, hashPassword } from "../utils/hashPassword.js";
import jwt from "jsonwebtoken";
import cloudinary from "../config/cloudinary.js";
// ====================== Signup ===========================
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    const passwordhashed = await hashPassword(password);

    const addUser = await User.create({
      name,
      email,
      password: passwordhashed,
    });
    const token = jwt.sign(
      { id: addUser._id, name, email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    res.status(200).json({ message: "Signup Successfull", addUser, token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ====================== Login ===========================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const matchPassword = await comparePassword(password, user.password);
    if (!matchPassword) {
      return res.status(400).json({ message: "Password does not match" });
    }

    const token = jwt.sign(
      { id: user._id, name: user.name, email , imageUrl : user.imageUrl },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    res.status(200).json({ message: "Login Successfully", token });
  } catch (error) {
    res.status(200).json({ message: error.message });
  }
};

// ====================== Users ============================
export const users = async (req, res) => {
  try {
    const allUsers = await User.find({});
    res.status(200).json({ message: "Users fetch successfully", allUsers });
  } catch (error) {
    res.status(500).json({ message: "Users fetch failed" });
  }
};
// ===================== Get Specific User ========================
export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id, req.body);
    if (!user) {
      res.status(500).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User found successfully", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========================== Update Specific User  ====================
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    let { name, email, phone, about } = req.body;
    let result;
    if (req.files && req.files.photo) {
      const file = req.files.photo;
      result = await cloudinary.uploader.upload(file.tempFilePath);
    }
    console.log("result", result);

    if (name == "" || email == "") {
      return res.status(400).json({
        message: "Without empty name and email the user not be updated",
      });
    }

    if (phone == undefined || about == undefined) {
      phone = "";
      about = "";
    }

    const existingUser = await User.findById(id);
    const imageUrlToCompare = result?.secure_url || existingUser.imageUrl;

    if (
      existingUser.name === name &&
      existingUser.email === email &&
      existingUser.phone === phone &&
      existingUser.about === about &&
      existingUser.imageUrl === imageUrlToCompare
    ) {
      return res
        .status(200)
        .json({ message: "The user already upto date", existingUser });
    }

    const updateUser = await User.findByIdAndUpdate(
      id,
      {
        name,
        email,
        phone,
        about,
        imageUrl: result?.secure_url || existingUser.imageUrl,
      },
      {
        new: true,
      }
    );
    res.status(200).json({ message: "User updated successfully", updateUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
