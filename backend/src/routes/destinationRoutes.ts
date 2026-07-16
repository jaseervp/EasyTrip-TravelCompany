import express from 'express';
import {
  getDestinations,
  getDestinationById,
  createDestination,
  updateDestination,
  deleteDestination,
} from '../controllers/destinationController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.route('/').get(getDestinations).post(protect, createDestination);
router
  .route('/:id')
  .get(getDestinationById)
  .put(protect, updateDestination)
  .delete(protect, deleteDestination);

export default router;
