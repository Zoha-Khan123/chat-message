import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./config/database.js";
import UserRoute from "./routes/user.route.js";
import ChatRoute from "./routes/chat.route.js";
import fileUpload from "express-fileupload";
import { createServer } from "http";
import { Server } from "socket.io";

dotenv.config();
const app = express();
const server = createServer(app);
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('send_message', (msg) => {
    io.emit('receive_message', msg); // sab clients ko message bhejo
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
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
