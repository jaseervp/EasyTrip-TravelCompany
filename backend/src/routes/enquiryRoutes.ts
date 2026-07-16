import express from 'express';
import {
  getEnquiries,
  getEnquiryById,
  createEnquiry,
  updateEnquiryStatus,
  deleteEnquiry,
} from '../controllers/enquiryController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.route('/').get(protect, getEnquiries).post(createEnquiry);
router
  .route('/:id')
  .get(protect, getEnquiryById)
  .put(protect, updateEnquiryStatus)
  .delete(protect, deleteEnquiry);

export default router;
