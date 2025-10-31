import Post from "../model/post.js"; 
import User from "../model/user.js";

// Create Post
export const createPost = async (req, res) => {
  try {
    const { type, message, videoLink } = req.body;

    if (!type || !message) {
      return res.status(400).json({ message: "Type and message are required", success: false });
    }

    const newPost = await Post.create({
      user: req.user, 
      type,
      message,
      videoLink: videoLink || ""
    });

    res.status(201).json({ success: true, post: newPost });
  } catch (err) {
    console.error("Create post error:", err);
    res.status(500).json({ success: false, message: "Failed to create post" });
  }
};

// Get My Posts
export const getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({ user: req.user }).sort({ createdAt: -1 });
    res.json({ success: true, posts });
  } catch (err) {
    console.error("Fetch posts error:", err);
    res.status(500).json({ success: false, message: "Failed to fetch posts" });
  }
};

// Update Post
export const updatePost = async (req, res) => {
  try {
    const { type, message, videoLink } = req.body;
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found", success: false });
    if (post.user.toString() !== req.user) {
      return res.status(403).json({ message: "Unauthorized", success: false });
    }

    post.type = type;
    post.message = message;
    post.videoLink = videoLink || "";
    await post.save();

    res.json({ success: true, post });
  } catch (err) {
    console.error("Update post error:", err);
    res.status(500).json({ success: false, message: "Failed to update post" });
  }
};

// Delete Post
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found", success: false });
    if (post.user.toString() !== req.user) {
      return res.status(403).json({ message: "Unauthorized", success: false });
    }

    await Post.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Post deleted" });
  } catch (err) {
    console.error("Delete post error:", err);
    res.status(500).json({ success: false, message: "Failed to delete post" });
  }
};

// Get Posts by Email (View others' posts)
export const getPostsByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found", success: false });

    const posts = await Post.find({ user: user._id }).sort({ createdAt: -1 });
    res.json({ success: true, posts });
  } catch (err) {
    console.error("Get posts by email error:", err);
    res.status(500).json({ success: false, message: "Failed to get posts" });
  }
};
