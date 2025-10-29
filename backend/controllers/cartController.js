

import CartItem from '../models/CartItem.js';
import Product from '../models/Product.js'; 

const MOCK_USER_ID = "mock_user_123";


const calculateCartTotal = (items) => {
  if (!items || items.length === 0) {
    return 0;
  }
  
  const total = items.reduce((sum, item) => {
 
    if (item.product && item.product.price) {
      return sum + (item.product.price * item.quantity);
    }
    return sum;
  }, 0);
  
  return parseFloat(total.toFixed(2));
};

export const getCart = async (req, res) => {
  try {
    const cartItems = await CartItem.find({ userId: MOCK_USER_ID })
      .populate('product'); 

    const total = calculateCartTotal(cartItems);

    const formattedItems = cartItems.map(item => ({
      id: item.product._id,
      name: item.product.title,
      price: item.product.price,
      quantity: item.quantity,
      cartItemId: item._id 
    }));

    res.json({
      items: formattedItems,
      total: total,
    });

  } catch (error) {
    console.error('Error fetching cart:', error.message);
    res.status(500).json({ message: 'Error fetching cart' });
  }
};

export const addItemToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || !quantity || quantity <= 0) {
    return res.status(400).json({ message: 'Invalid product data' });
  }

  try {
    let cartItem = await CartItem.findOne({ 
      userId: MOCK_USER_ID, 
      product: productId 
    });

    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      cartItem = new CartItem({
        userId: MOCK_USER_ID,
        product: productId,
        quantity: quantity,
      });
      await cartItem.save();
    }
    const allCartItems = await CartItem.find({ userId: MOCK_USER_ID })
      .populate('product');
      
    const total = calculateCartTotal(allCartItems);
    
    const formattedItems = allCartItems.map(item => ({
      id: item.product._id,
      name: item.product.title,
      price: item.product.price,
      quantity: item.quantity,
      cartItemId: item._id
    }));

    res.status(201).json({
      items: formattedItems,
      total: total,
    });

  } catch (error) {
    console.error('Error adding item to cart:', error.message);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Error adding item to cart' });
  }
};

export const deleteItemFromCart = async (req, res) => {
  const { id: productId } = req.params;

  try {
    const result = await CartItem.deleteOne({ 
      userId: MOCK_USER_ID, 
      product: productId 
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    const allCartItems = await CartItem.find({ userId: MOCK_USER_ID })
      .populate('product');
      
    const total = calculateCartTotal(allCartItems);
    
    const formattedItems = allCartItems.map(item => ({
      id: item.product._id,
      name: item.product.title,
      price: item.product.price,
      quantity: item.quantity,
      cartItemId: item._id
    }));

    res.json({
      items: formattedItems,
      total: total,
    });

  } catch (error) {
    console.error('Error deleting item from cart:', error.message);
    res.status(500).json({ message: 'Error deleting item from cart' });
  }
};

export const checkout = async (req, res) => {
  try {

    const cartItems = await CartItem.find({ userId: MOCK_USER_ID })
      .populate('product');

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cannot checkout with an empty cart." });
    }

    const total = calculateCartTotal(cartItems);

    const formattedItems = cartItems.map(item => ({
      id: item.product._id,
      name: item.product.title,
      price: item.product.price,
      quantity: item.quantity,
    }));

    const receipt = {
      message: 'Checkout successful!',
      orderId: `order_${Date.now()}`,
      timestamp: new Date().toISOString(),
      total: total,
      items: formattedItems,
    };
    
    await CartItem.deleteMany({ userId: MOCK_USER_ID });

    res.json(receipt);

  } catch (error) {
    console.error('Error during checkout:', error.message);
    res.status(500).json({ message: 'Error during checkout' });
  }
};

export const updateItemQuantity = async (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || quantity == null || quantity < 0) {
    return res.status(400).json({ message: 'Invalid product data' });
  }

  try {
    if (quantity === 0) {
      await CartItem.deleteOne({ 
        userId: MOCK_USER_ID, 
        product: productId 
      });
    } else {
      const cartItem = await CartItem.findOneAndUpdate(
        { userId: MOCK_USER_ID, product: productId },
        { quantity: quantity },
        { new: true } 
      );

      if (!cartItem) {
        return res.status(404).json({ message: 'Item not found in cart' });
      }
    }

    const allCartItems = await CartItem.find({ userId: MOCK_USER_ID })
      .populate('product');
      
    const total = calculateCartTotal(allCartItems);
    
    const formattedItems = allCartItems.map(item => ({
      id: item.product._id,
      name: item.product.title,
      price: item.product.price,
      quantity: item.quantity,
      cartItemId: item._id
    }));

    res.json({
      items: formattedItems,
      total: total,
    });

  } catch (error) {
    console.error('Error updating item quantity:', error.message);
    res.status(500).json({ message: 'Error updating item quantity' });
  }
};