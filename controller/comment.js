import Comment from '../model/comment.js';
import Post from '../model/post.js';
import User from '../model/user.js';

// ✅ Create a comment for a specific post
// POST /api/comments/:postId
export const createComment = async (req, res) => {
  try {
    const { postId } = req.params;
    const { comment } = req.body;

    if (!comment || !comment.trim()) {
      return res.status(400).json({ message: "Comment text is required." });
    }

    // Validate post
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found." });
    }

    // Create and save comment
    const newComment = new Comment({
      user: req.user.id, // ✅ Auth middleware should attach req.user
      post: postId,
      comment: comment.trim()
    });

    await newComment.save();

    // Populate user data for response
    const populatedComment = await Comment.findById(newComment._id)
      .populate("user", "name");

    res.status(201).json({
      success: true,
      comment: {
        text: populatedComment.comment,
        authorName: populatedComment.user?.name || "Unknown",
        createdAt: populatedComment.createdAt
      }
    });
  } catch (err) {
    console.error("Error creating comment:", err);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ✅ Get all comments for a specific post
// GET /api/comments/:postId
export const getCommentsByPost = async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await Comment.find({ post: postId })
      .populate("user", "name")
      .sort({ createdAt: 1 });

    const formatted = comments.map(c => ({
      text: c.comment,
      authorName: c.user?.name || "Unknown",
      createdAt: c.createdAt
    }));

    res.status(200).json({ success: true, comments: formatted });
  } catch (err) {
    console.error("Error fetching comments:", err);
    res.status(500).json({ message: "Could not retrieve comments." });
  }
};
