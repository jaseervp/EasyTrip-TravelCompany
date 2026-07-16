import mongoose from 'mongoose';

const packageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    destination: { type: String, required: true },
    country: { type: String, required: true },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    duration: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    overview: { type: String, required: true },
    highlights: [{ type: String }],
    includedServices: [{ type: String }],
    excludedServices: [{ type: String }],
    travelPlan: [
      {
        day: { type: Number },
        title: { type: String },
        description: { type: String },
      },
    ],
    maximumPeople: { type: Number },
    minimumAge: { type: Number },
    hotelType: { type: String },
    transportation: { type: String },
    meals: [{ type: String }],
    coverImage: { type: String, required: true },
    galleryImages: [{ type: String }],
    status: { type: String, enum: ['Publish', 'Draft', 'Archive'], default: 'Draft' },
    featured: { type: Boolean, default: false },
    popular: { type: Boolean, default: false },
    trending: { type: Boolean, default: false },
    seoMetaTitle: { type: String },
    seoDescription: { type: String },
  },
  { timestamps: true }
);

const Package = mongoose.model('Package', packageSchema);

export default Package;
