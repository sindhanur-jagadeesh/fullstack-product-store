require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const app = express();
// Middleware
app.use(cors());
app.use(express.json());
// lets us read JSON from req.body (needed on Day 2)
const productRoutes = require('./routes/productrouters');
app.use('/api/products', productRoutes);
// Test route
app.get('/', (req, res) => {
res.send('Product Store API is running');
});
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
app.listen(PORT, () => console.log(`Server running on
http://localhost:${PORT}`));
});