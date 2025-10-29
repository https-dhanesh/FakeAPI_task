import express from 'express';
import cors from 'cors';
import axios from 'axios';
import apiRoutes from './routes/index.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json())

app.get('/',(req,res)=>{
    res.send('Vibe Commerce Backend is running');
})

app.use('/api',apiRoutes)

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected!');
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server is listening on http://localhost:${port}`);
  });
});