import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true
  },
  type: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  videoLink: {
    type: String,
    default: ""
  }
}, { timestamps: true });

const Post = mongoose.model("Post", postSchema);
export default Post; 
