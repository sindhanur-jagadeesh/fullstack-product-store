require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/product');
const run = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    // 1. A valid product
    const laptop = await Product.create({
        name: 'Dell Inspiron 15',
        description: '8GB RAM, 512GB SSD',
        price: 55000,
        category: 'Electronics',
        quantity: 10,
    });
    console.log('Saved:', laptop);
    // 2. An invalid product: no name and a negative price
    try {
        await Product.create({ price: -100 });
    } catch (err) {
        console.log('Validation failed as expected:', err.message);
    }
    await mongoose.disconnect();
};

run();