import { Request, Response } from 'express';
import Destination from '../models/Destination';

// @desc    Get all destinations
// @route   GET /api/destinations
// @access  Public
export const getDestinations = async (req: Request, res: Response) => {
  try {
    const destinations = await Destination.find({});
    res.json(destinations);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single destination
// @route   GET /api/destinations/:id
// @access  Public
export const getDestinationById = async (req: Request, res: Response) => {
  try {
    const dest = await Destination.findById(req.params.id);
    if (dest) {
      res.json(dest);
    } else {
      res.status(404).json({ message: 'Destination not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a destination
// @route   POST /api/destinations
// @access  Private/Admin
export const createDestination = async (req: Request, res: Response) => {
  try {
    const dest = new Destination(req.body);
    const createdDestination = await dest.save();
    res.status(201).json(createdDestination);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a destination
// @route   PUT /api/destinations/:id
// @access  Private/Admin
export const updateDestination = async (req: Request, res: Response) => {
  try {
    const dest = await Destination.findById(req.params.id);

    if (dest) {
      Object.assign(dest, req.body);
      const updatedDestination = await dest.save();
      res.json(updatedDestination);
    } else {
      res.status(404).json({ message: 'Destination not found' });
    }
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a destination
// @route   DELETE /api/destinations/:id
// @access  Private/Admin
export const deleteDestination = async (req: Request, res: Response) => {
  try {
    const dest = await Destination.findById(req.params.id);

    if (dest) {
      await Destination.deleteOne({ _id: dest._id });
      res.json({ message: 'Destination removed' });
    } else {
      res.status(404).json({ message: 'Destination not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
