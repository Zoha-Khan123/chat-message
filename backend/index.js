import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./config/database.js";
import UserRoute from "./routes/user.route.js";
import ChatRoute from "./routes/chat.route.js";
import fileUpload from "express-fileupload";
import { createServer } from "http";
import { Server } from "socket.io";
import presence from "./utils/presence.js";
import User from "./models/User.js";

dotenv.config();
const app = express();
const server = createServer(app);
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.id;  // ab tumhe userId mil gaya
    console.log("index ke id",socket.userId);
    
    next();
  } catch (err) {
    next(new Error("Authentication failed"));
  }
});

io.on("connection", (socket ) => {
  console.log("User connected:", socket.id);
 
  
  presence.addUser(socket.userId, socket.id);
  socket.on("send_message", (msg) => {
    io.emit("receive_message", msg); // sab clients ko message bhejo
  });

  // Jab user connect hota hai
  socket.broadcast.emit("user:online", { userId: socket.userId });
  socket.on("disconnect", async () => {
    console.log("User disconnected:", socket.id);
    const leftUserId = presence.removeUser(socket.id);
    if (leftUserId) {
      // DB me lastSeen update karo
      await User.findByIdAndUpdate(leftUserId, { lastSeen: new Date() });
      socket.broadcast.emit("user:offline", { userId: leftUserId });
    }
  });
});

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  })
);

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.get("/", (req, res) => {
  res.send("Hello from node.js");
});

// Connect Auth Route
app.use("/user", UserRoute);
app.use("/chat", ChatRoute);

// Mongodb Connection
connectDb();

// Start Server
const port = process.env.PORT;
server.listen(port, () => console.log(`Server running on :${port}`));
