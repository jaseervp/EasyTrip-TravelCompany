import express from 'express';
import { getSettings, updateSettings } from '../controllers/settingsController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.route('/').get(getSettings).put(protect, updateSettings);

export default router;
