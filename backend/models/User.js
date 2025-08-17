import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "please enter name"],
    },
    email: {
      type: String,
      required: [true, "please enter email"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "please enter password"],
    },
    phone: {
      type: String,
    },
    about: {
      type: String,
    },
    imageUrl: {
      type: String,
    },
    lastSeen: {
      type : String
    },
    online : {
      type : Boolean
    }
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);
export default User;
