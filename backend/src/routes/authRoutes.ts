import express from 'express';
import { authAdmin, registerAdmin, getAdminProfile } from '../controllers/authController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.post('/login', authAdmin);
router.post('/register', registerAdmin);
router.get('/profile', protect, getAdminProfile);

export default router;
