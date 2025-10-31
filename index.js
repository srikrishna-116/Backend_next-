import express from "express";
import db from "./db.js";
import userRouter from "./routes/user.js";
import postRouter from "./routes/Post2.js"; 

import commentRoutes from './routes/comment.js';





import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();
const app = express();

// Connect to MongoDB
db();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

app.use("/api/user", userRouter);
app.use("/api/posts", postRouter); 
app.use('/api/comments', commentRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
