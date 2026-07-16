import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true },
    profileImage: { type: String },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    destination: { type: String, required: true },
    country: { type: String },
    status: { 
      type: String, 
      enum: ['Pending', 'Approved', 'Rejected'], 
      default: 'Pending' 
    },
  },
  { timestamps: true }
);

const Review = mongoose.model('Review', reviewSchema);

export default Review;
