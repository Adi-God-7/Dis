const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
    supplierName: {
        type: String,
        required: true,
        unique: true
    },
    location: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true,
        unique: true,
        match: /^[0-9]{10}$/  
    },
    password: {       
        type: String,
        required: true
    },
    stock: {
        beds: { type: Number, default: 0 },
        medicine: { type: String, default: 'Good' },
        staff: { type: String, default: 'Optimal' }
    }
});

const Supplier = mongoose.model('Supplier', supplierSchema);

module.exports = Supplier;
