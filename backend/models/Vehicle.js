const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({

    make: {
        type: String,
        required: true
    },

    model: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        default: 1
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Vehicle", vehicleSchema);