require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/product');
const Order = require('./models/order');
 
const products = [
  { name: 'Dell Inspiron 15', description: '8GB RAM, 512GB SSD', price: 55000, category: 'Electronics', quantity: 10 },
  { name: 'iPhone 15', description: '128GB, Black', price: 70000, category: 'Electronics', quantity: 5 },
  { name: 'Boat Earbuds', description: 'Wireless, 40h battery', price: 1500, category: 'Electronics', quantity: 25 },
  { name: 'Cotton T-Shirt', description: 'Size M, Blue', price: 499, category: 'Clothing', quantity: 40 },
  { name: 'Denim Jeans', description: 'Slim fit, Size 32', price: 1299, category: 'Clothing', quantity: 15 },
  { name: 'Basmati Rice 5kg', description: 'Premium quality', price: 650, category: 'Groceries', quantity: 30 },
  { name: 'Sunflower Oil 1L', price: 160, category: 'Groceries', quantity: 2 },
  { name: 'Atomic Habits', description: 'James Clear', price: 450, category: 'Books', quantity: 8 },
  { name: 'Wings of Fire', description: 'A.P.J. Abdul Kalam', price: 300, category: 'Books', quantity: 0 },
  { name: 'Water Bottle', description: 'Steel, 1L', price: 350, quantity: 20 }, // category becomes "Other"
];
 
const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');
 
  // 1. Delete old data so running the script twice doesn't create duplicates
  await Order.deleteMany({});
  await Product.deleteMany({});
 
  // 2. Add all products at once
  const savedProducts = await Product.insertMany(products);
  console.log(`${savedProducts.length} products added`);
 
  // 3. Add orders that use the real product _ids
  const orders = [
    {
      customerName: 'Ravi Kumar',
      phone: '9876543210',
      items: [
        { product: savedProducts[0]._id, quantity: 1, price: savedProducts[0].price },
        { product: savedProducts[2]._id, quantity: 2, price: savedProducts[2].price },
      ],
      status: 'Delivered',
    },
    {
      customerName: 'Priya Sharma',
      phone: '9123456780',
      items: [
        { product: savedProducts[3]._id, quantity: 3, price: savedProducts[3].price },
        { product: savedProducts[7]._id, quantity: 1, price: savedProducts[7].price },
      ],
    },
  ];
 
  // .create() (not insertMany) so the totalAmount pre-save hook runs
  const savedOrders = await Order.create(orders);
  console.log(`${savedOrders.length} orders added`);
 
  // 4. Show an order with full product details (populate)
  const order = await Order.findOne().populate('items.product', 'name price');
  console.log(JSON.stringify(order, null, 2));
 
  await mongoose.disconnect();
};
 
run().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});