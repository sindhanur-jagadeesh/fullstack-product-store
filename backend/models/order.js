const mongoose = require('mongoose');

// One line inside an order
const orderItemSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
            min: [1, 'Quantity must be at least 1'],
        },
        price: {
            type: Number,
            required: true,
            min: [0, 'Price cannot be negative'],
        },
    },
    { _id: false }
);

const orderSchema = new mongoose.Schema(
    {
        customerName: {
            type: String,
            required: [true, 'Customer name is required'],
            trim: true,
        },
        phone: {
            type: String,
            match: [/^[0-9]{10}$/, 'Phone must be 10 digits'],
        },
        items: {
            type: [orderItemSchema],
            validate: [(arr) => arr.length > 0, 'Order must have at least one item'],
        },
        totalAmount: {
            type: Number,
            default: 0,
        },
        status: {
            type: String,
            enum: ['Pending', 'Shipped', 'Delivered', 'Cancelled'],
            default: 'Pending',
        },
    },
    { timestamps: true }
);

// Work out the total automatically before saving
orderSchema.pre('save', function () {
    this.totalAmount = this.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
});

module.exports = mongoose.model('Order', orderSchema);
