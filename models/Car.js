import mongoose from 'mongoose';

const carSchema = new mongoose.Schema(
  {
    make: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },
    year: { type: Number, required: true, min: 1900, max: new Date().getFullYear() + 1 },
    price: { type: Number, required: true, min: 0 },
    mileage: { type: Number, required: true, min: 0 },
    condition: {
      type: String,
      enum: ['New', 'Used', 'Certified Pre-Owned'],
      default: 'Used',
    },
    fuelType: {
      type: String,
      enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid'],
      default: 'Petrol',
    },
    transmission: {
      type: String,
      enum: ['Manual', 'Automatic'],
      default: 'Manual',
    },
    location: { type: String, trim: true },
    image: { type: String, trim: true }, // external URL to the car photo, frontend falls back to a placeholder
    description: { type: String, trim: true, maxlength: 2000 },
    stockNumber: { type: String, unique: true, sparse: true }, // shown on the frontend's "stock-tag" badge
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

// Auto-generate a short stock number like "CH4F2A" on first save
carSchema.pre('save', function assignStockNumber(next) {
  if (!this.stockNumber) {
    this.stockNumber = 'CH' + this._id.toString().slice(-6).toUpperCase();
  }
  next();
});

carSchema.index({ make: 'text', model: 'text' });

const Car = mongoose.model('Car', carSchema);
export default Car;
