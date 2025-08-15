import mongoose from "mongoose";

export const Chat = mongoose.Schema(
  {
    message: {
      type: String,
    },

    senderId: {
      type: String,
    },

    receiverId: {
      type: String,
    },

    chatId: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const ChatMessages = mongoose.model("ChatMessages", Chat);
export default ChatMessages;
