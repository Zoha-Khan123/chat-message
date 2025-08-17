import ChatMessages from "../models/Chat.js";
import User from "../models/User.js";
import {io} from "../index.js"
import mongoose from "mongoose";
import presence from "../utils/presence.js";

// ==================== Chat Messages ======================
export const chatMessages = async (req, res) => {
  try {
    const messages = await ChatMessages.create(req.body);
    //  io.emit("new-message", messages);
    res.status(200).json({ message: "Message sent successfully", messages });
  } catch (error) {
    res.status(500).json({ message: "Message not sent" });
  }
};

// ==================== Show Messages ======================
export const showMessages = async (req, res) => {
  const chatId = req.params.id;
  try {
    const showMessages = await ChatMessages.find({ chatId: chatId });
    io.emit("new-message", showMessages);
    res.status(200).json({ message: "Messages fetched", showMessages });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Messages fetch failed", error: error.message });
  }
};


// =================== Online Status Check ===================
export const statusCheck = async (req, res) => {
  const { id } = req.params;
  console.log("chatke id",id);
  
  const online = presence.isOnline(id);
  const user = await User.findById(id).select('lastSeen');
  res.json({ online, lastSeen: user?.lastSeen || null ,requestedBy: req.user.id,});
};



// ====================== Last Message =============================

export const getUsersWithLastMessage = async (req, res) => {
  try {
    const userId = req.params.id; // logged in user
    const allUsers = await User.find({});
    const usersChatId = allUsers.map((user)=>{
      const chatId =  user._id < userId ? userId + user._id : user._id + userId
      return chatId
    })
    console.log("userid",userId);
    
    const userObjectId = new mongoose.Types.ObjectId(userId);
    console.log("userobjectid",userObjectId);
    

    const lastMessages = await ChatMessages.aggregate([
      {
        $match: {
          $or: [
            { chatId: usersChatId },
          ]
        }
      },
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: "$chatId", // group by chatId instead of friendId
          lastMessage: { $first: "$message" },
          createdAt: { $first: "$createdAt" },
          senderId: { $first: "$senderId" },
          receiverId: { $first: "$receiverId" }
        }
      },
      { $sort: { createdAt: -1 } }
    ]);

    // Identify friend ID and fetch details
    const results = await Promise.all(
      lastMessages.map(async (msg) => {
        const friendId =
          msg.senderId.toString() === userId
            ? msg.receiverId
            : msg.senderId;

        const friend = await User.findById(friendId).select("name imageUrl");
        return {
          _id: friend._id,
          name: friend.name,
          imageUrl: friend.imageUrl,
          lastMessage: msg.lastMessage,
          time: msg.createdAt
        };
      })
    );

    res.status(200).json({ message: "Last messages fetched", results });
  } catch (error) {
    res.status(500).json({
      message: "Last messages fetch failed",
      error: error.message
    });
  }
};



