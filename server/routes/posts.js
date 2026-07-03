import express from 'express';
import Post from '../models/Post.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Get all posts
router.get('/', authenticateToken, async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('author', 'name email role')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    console.error('Fetch Posts Error:', error);
    res.status(500).json({ message: 'Server error while fetching posts' });
  }
});

// Create new post (Manager & Admin only)
router.post('/', authenticateToken, requireRole(['Manager', 'Admin']), async (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }

  try {
    const newPost = new Post({
      title,
      content,
      author: req.user._id,
    });

    await newPost.save();
    
    const populatedPost = await Post.findById(newPost._id).populate('author', 'name email role');

    res.status(201).json({
      message: 'Post created successfully',
      post: populatedPost,
    });
  } catch (error) {
    console.error('Create Post Error:', error);
    res.status(500).json({ message: 'Server error while creating post' });
  }
});

export default router;
