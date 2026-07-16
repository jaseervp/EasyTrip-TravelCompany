import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    whatsappNumber: { type: String },
    country: { type: String },
    city: { type: String },
    destination: { type: String, required: true },
    travelDate: { type: Date },
    returnDate: { type: Date },
    adults: { type: Number, default: 2 },
    children: { type: Number, default: 0 },
    budget: { type: String },
    travelType: { type: String },
    message: { type: String },
    status: { 
      type: String, 
      enum: ['New', 'Contacted', 'In Progress', 'Converted', 'Closed'], 
      default: 'New' 
    },
    notes: { type: String },
  },
  { timestamps: true }
);

const Enquiry = mongoose.model('Enquiry', enquirySchema);

export default Enquiry;
