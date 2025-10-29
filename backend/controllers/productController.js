import axios from "axios";
import Product from '../models/Product.js';

export const getProducts = async (req, res) => {
  try {
    
    const products = await Product.find({});

    const formattedProducts = products.map(p => ({
      id: p._id,
      name: p.title,
      price: p.price,
      image: p.image,
    }));

    res.json(formattedProducts);

  } catch (error) {
    console.error('Error fetching products from DB:', error.message);
    res.status(500).json({ message: 'Error fetching products' });
  }
};


export const seedProducts = async (req, res) => {
  try {

    const response = await axios.get('https://fakestoreapi.com/products');
    const productsFromApi = response.data;

    const formattedProducts = productsFromApi.map(p => ({
      _id: p.id,
      title: p.title,
      price: p.price,
      description: p.description,
      category: p.category,
      image: p.image,
      rating: p.rating,
    }));

    await Product.deleteMany({});
    console.log('Products collection cleared.');

    await Product.insertMany(formattedProducts);
    console.log('Database seeded successfully!');
    
    res.status(201).json({ message: 'Database seeded successfully!' });

  } catch (error) {
    console.error('Error seeding database:', error.message);
    res.status(500).json({ message: 'Error seeding database' });
  }
};