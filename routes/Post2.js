import express from "express";
import {
  createPost,
  getMyPosts,
  updatePost,
  deletePost,
  getPostsByEmail
} from "../controller/Post1.js"; 

import authUser from "../controller/authuser.js";

const router = express.Router();

router.post("/create", authUser, createPost);
router.get("/myposts", authUser, getMyPosts);
router.put("/update/:id", authUser, updatePost);
router.delete("/delete/:id", authUser, deletePost);
router.get("/byemail", getPostsByEmail);

export default router;
