import mongoose from 'mongoose';

const destinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    country: { type: String, required: true },
    state: { type: String },
    description: { type: String, required: true },
    weather: { type: String },
    bestTimeToVisit: { type: String },
    popularAttractions: [{ type: String }],
    travelTips: [{ type: String }],
    thumbnail: { type: String, required: true },
    gallery: [{ type: String }],
    video: { type: String },
    mapLocation: { type: String }, // Embed link
    featured: { type: Boolean, default: false },
    popular: { type: Boolean, default: false },
    status: { type: String, enum: ['Publish', 'Draft', 'Archive'], default: 'Draft' },
    seoMetaTitle: { type: String },
    seoDescription: { type: String },
  },
  { timestamps: true }
);

const Destination = mongoose.model('Destination', destinationSchema);

export default Destination;
