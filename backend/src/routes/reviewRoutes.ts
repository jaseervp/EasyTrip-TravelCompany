import express from 'express';
import {
  getReviews,
  getReviewById,
  createReview,
  updateReviewStatus,
  deleteReview,
} from '../controllers/reviewController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

// Custom middleware to optionally inject admin user if token exists, without strictly requiring it
// This allows getReviews to behave differently based on whether it's an admin or public user
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin';
import { AuthRequest } from '../middlewares/authMiddleware';

const optionalAuth = async (req: AuthRequest, res: express.Response, next: express.NextFunction) => {
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      const token = req.headers.authorization.split(' ')[1];
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);
      req.admin = await Admin.findById(decoded.id).select('-password');
    } catch (error) {
      // Ignore error for optional auth
    }
  }
  next();
};

router.route('/').get(optionalAuth, getReviews).post(createReview);
router
  .route('/:id')
  .get(getReviewById)
  .put(protect, updateReviewStatus)
  .delete(protect, deleteReview);

export default router;
