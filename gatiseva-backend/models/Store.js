import mongoose from 'mongoose';

const storeSchema = new mongoose.Schema({
  storeId: {
    type: String,
    required: [true, 'Store ID is required'],
    unique: true,
    trim: true,
    maxlength: [20, 'Store ID cannot exceed 20 characters']
  },
  storeName: {
    type: String,
    required: [true, 'Store name is required'],
    trim: true,
    maxlength: [100, 'Store name cannot exceed 100 characters']
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
    trim: true,
    maxlength: [200, 'Address cannot exceed 200 characters']
  },
  city: {
    type: String,
    required: [true, 'City is required'],
    trim: true,
    maxlength: [50, 'City cannot exceed 50 characters']
  },
  state: {
    type: String,
    required: [true, 'State is required'],
    trim: true,
    maxlength: [50, 'State cannot exceed 50 characters']
  },
  zipCode: {
    type: String,
    required: [true, 'Zip code is required'],
    trim: true,
    maxlength: [10, 'Zip code cannot exceed 10 characters']
  },
  country: {
    type: String,
    required: [true, 'Country is required'],
    trim: true,
    maxlength: [50, 'Country cannot exceed 50 characters'],
    default: 'India'
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    maxlength: [15, 'Phone number cannot exceed 15 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  managerName: {
    type: String,
    required: [true, 'Manager name is required'],
    trim: true,
    maxlength: [100, 'Manager name cannot exceed 100 characters']
  },
  managerPhone: {
    type: String,
    required: [true, 'Manager phone is required'],
    trim: true,
    maxlength: [15, 'Manager phone cannot exceed 15 characters']
  },
  openTime: {
    type: String,
    required: [true, 'Open time is required'],
    trim: true
  },
  closeTime: {
    type: String,
    required: [true, 'Close time is required'],
    trim: true
  },
  radiusKm: {
    type: Number,
    required: [true, 'Radius is required'],
    min: [0, 'Radius cannot be negative'],
    default: 3
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  },
  logo: {
    url: {
      type: String,
      default: null
    },
    public_id: {
      type: String,
      default: null
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update updatedAt on save
storeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for search
storeSchema.index({ storeName: 'text', storeId: 'text', city: 'text', managerName: 'text' });

const Store = mongoose.model('Store', storeSchema);

export default Store;
