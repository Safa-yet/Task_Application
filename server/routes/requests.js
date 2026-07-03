import express from 'express';
import RoleRequest from '../models/RoleRequest.js';
import User from '../models/User.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Submit a request to become a Manager (User only)
router.post('/', authenticateToken, requireRole(['User']), async (req, res) => {
  const { reason } = req.body;

  if (!reason) {
    return res.status(400).json({ message: 'Reason is required' });
  }

  try {
    // Check if user already has an active (Pending or Approved) request
    const existingRequest = await RoleRequest.findOne({
      user: req.user._id,
      status: { $in: ['Pending', 'Approved'] }
    });

    if (existingRequest) {
      if (existingRequest.status === 'Approved') {
        return res.status(400).json({ message: 'You are already approved to be a Manager' });
      }
      return res.status(400).json({ message: 'You already have a pending promotion request' });
    }

    const newRequest = new RoleRequest({
      user: req.user._id,
      reason,
    });

    await newRequest.save();

    res.status(201).json({
      message: 'Promotion request submitted successfully',
      request: newRequest,
    });
  } catch (error) {
    console.error('Submit Request Error:', error);
    res.status(500).json({ message: 'Server error while submitting request' });
  }
});

// Get calling user's request status
router.get('/my-request', authenticateToken, async (req, res) => {
  try {
    const request = await RoleRequest.findOne({ user: req.user._id })
      .sort({ createdAt: -1 }); // Get the latest one
    res.json(request || null);
  } catch (error) {
    console.error('Fetch My Request Error:', error);
    res.status(500).json({ message: 'Server error while fetching request status' });
  }
});

// Get all requests (Admin only)
router.get('/', authenticateToken, requireRole(['Admin']), async (req, res) => {
  try {
    const requests = await RoleRequest.find()
      .populate('user', 'name email role')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    console.error('Fetch Requests Error:', error);
    res.status(500).json({ message: 'Server error while fetching requests' });
  }
});

// Approve or Reject a request (Admin only)
router.put('/:id', authenticateToken, requireRole(['Admin']), async (req, res) => {
  const { status } = req.body;
  const requestId = req.params.id;

  if (!status || !['Approved', 'Rejected'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status. Must be Approved or Rejected' });
  }

  try {
    const request = await RoleRequest.findById(requestId);
    if (!request) {
      return res.status(404).json({ message: 'Role request not found' });
    }

    if (request.status !== 'Pending') {
      return res.status(400).json({ message: `Request has already been ${request.status}` });
    }

    request.status = status;
    await request.save();

    // If approved, update user's role to Manager
    if (status === 'Approved') {
      const user = await User.findById(request.user);
      if (user) {
        user.role = 'Manager';
        await user.save();
      }
    }

    const updatedRequest = await RoleRequest.findById(requestId).populate('user', 'name email role');

    res.json({
      message: `Request successfully ${status.toLowerCase()}`,
      request: updatedRequest,
    });
  } catch (error) {
    console.error('Update Request Error:', error);
    res.status(500).json({ message: 'Server error while updating request' });
  }
});

export default router;
