import { Request, Response } from 'express';
import Review from '../models/Review';

// @desc    Get all reviews
// @route   GET /api/reviews
// @access  Public (Only Approved) / Private Admin (All)
export const getReviews = async (req: any, res: Response) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query: any = {};
    
    // If not admin, only show approved reviews
    if (!req.admin) {
      query.status = 'Approved';
    } else if (req.query.status) {
      query.status = req.query.status;
    }

    if (req.query.search) {
      query.$or = [
        { customerName: { $regex: req.query.search, $options: 'i' } },
        { destination: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    const reviews = await Review.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Review.countDocuments(query);

    res.json({
      reviews,
      page,
      pages: Math.ceil(total / limit),
      total,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single review
// @route   GET /api/reviews/:id
// @access  Public
export const getReviewById = async (req: Request, res: Response) => {
  try {
    const review = await Review.findById(req.params.id);
    if (review) {
      res.json(review);
    } else {
      res.status(404).json({ message: 'Review not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a review
// @route   POST /api/reviews
// @access  Public
export const createReview = async (req: Request, res: Response) => {
  try {
    const review = new Review({
      ...req.body,
      status: 'Pending', // Force pending status for public submissions
    });
    const createdReview = await review.save();
    res.status(201).json(createdReview);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update review status (Approve/Reject)
// @route   PUT /api/reviews/:id
// @access  Private/Admin
export const updateReviewStatus = async (req: Request, res: Response) => {
  try {
    const review = await Review.findById(req.params.id);

    if (review) {
      review.status = req.body.status || review.status;
      const updatedReview = await review.save();
      res.json(updatedReview);
    } else {
      res.status(404).json({ message: 'Review not found' });
    }
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private/Admin
export const deleteReview = async (req: Request, res: Response) => {
  try {
    const review = await Review.findById(req.params.id);

    if (review) {
      await Review.deleteOne({ _id: review._id });
      res.json({ message: 'Review removed' });
    } else {
      res.status(404).json({ message: 'Review not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
