const mongoose = require('mongoose');
const { Schema } = mongoose;

const hospitalSchema = new Schema({
    hospitalName: {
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
        match: [/^[0-9]{10}$/, "Please enter a valid 10-digit phone number"]
    },
    password: {
        type: String,
        required: true
    },
    resources: {
        beds: { type: Number, default: 0 },
        medicine: { type: String, default: 'Good' },
        staff: { type: Number, default: 0 }
    },
    needs: [{
        bedsNeeded: { type: Number },
        medicineNeeded: { type: String },
        staffNeeded: { type: Number },
        timestamp: { type: Date, default: Date.now }
    }]
});

const Hospital = mongoose.model('Hospital', hospitalSchema);
module.exports = Hospital;
