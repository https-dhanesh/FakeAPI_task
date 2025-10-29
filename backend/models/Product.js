import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  // We'll use the ID from the Fake Store API to keep it simple
  _id: {
    type: Number,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  rating: {
    rate: { type: Number },
    count: { type: Number },
  },
}, {
  timestamps: true,
  _id: false 
});

const Product = mongoose.model('Product', productSchema);

export default Product;