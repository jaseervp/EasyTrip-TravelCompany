import { Request, Response } from 'express';
import Settings from '../models/Settings';

// @desc    Get website settings
// @route   GET /api/settings
// @access  Public
export const getSettings = async (req: Request, res: Response) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      // Create default settings if none exist
      settings = await Settings.create({});
    }
    res.json(settings);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update website settings
// @route   PUT /api/settings
// @access  Private/Admin
export const updateSettings = async (req: Request, res: Response) => {
  try {
    let settings = await Settings.findOne();
    
    if (settings) {
      Object.assign(settings, req.body);
      const updatedSettings = await settings.save();
      res.json(updatedSettings);
    } else {
      settings = await Settings.create(req.body);
      res.status(201).json(settings);
    }
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
