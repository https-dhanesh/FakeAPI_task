import mongoose from 'mongoose';
const { Schema } = mongoose;

const cartItemSchema = new Schema({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  
  product: {
    type: Number,
    ref: 'Product',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Quantity cannot be less than 1.'],
    default: 1,
  },
}, {
  timestamps: true,
});

const CartItem = mongoose.model('CartItem', cartItemSchema);

export default CartItem;