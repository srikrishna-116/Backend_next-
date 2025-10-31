import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Post", // ✅ fixed to match model
    required: true
  },
  comment: {
    type: String,
    required: true
  }
}, { timestamps: true });

const comment = mongoose.model("comment", commentSchema);
export default comment;
