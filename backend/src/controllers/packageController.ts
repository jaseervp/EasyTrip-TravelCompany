import { Request, Response } from 'express';
import Package from '../models/Package';

// @desc    Get all packages
// @route   GET /api/packages
// @access  Public
export const getPackages = async (req: Request, res: Response) => {
  try {
    const packages = await Package.find({});
    res.json(packages);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single package
// @route   GET /api/packages/:id
// @access  Public
export const getPackageById = async (req: Request, res: Response) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (pkg) {
      res.json(pkg);
    } else {
      res.status(404).json({ message: 'Package not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a package
// @route   POST /api/packages
// @access  Private/Admin
export const createPackage = async (req: Request, res: Response) => {
  try {
    const pkg = new Package(req.body);
    const createdPackage = await pkg.save();
    res.status(201).json(createdPackage);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a package
// @route   PUT /api/packages/:id
// @access  Private/Admin
export const updatePackage = async (req: Request, res: Response) => {
  try {
    const pkg = await Package.findById(req.params.id);

    if (pkg) {
      Object.assign(pkg, req.body);
      const updatedPackage = await pkg.save();
      res.json(updatedPackage);
    } else {
      res.status(404).json({ message: 'Package not found' });
    }
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a package
// @route   DELETE /api/packages/:id
// @access  Private/Admin
export const deletePackage = async (req: Request, res: Response) => {
  try {
    const pkg = await Package.findById(req.params.id);

    if (pkg) {
      await Package.deleteOne({ _id: pkg._id });
      res.json({ message: 'Package removed' });
    } else {
      res.status(404).json({ message: 'Package not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
