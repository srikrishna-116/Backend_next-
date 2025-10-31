import express from 'express';
import { createComment, getCommentsByPost } from '../controller/comment.js';
import authuser from '../controller/authuser.js'; // ✅ this is your auth middleware

const router = express.Router();

router.get('/:postId', getCommentsByPost);
router.post('/:postId', authuser, createComment); // ✅ ADD authuser here

export default router;
