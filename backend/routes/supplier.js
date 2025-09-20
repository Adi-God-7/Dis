const express = require('express');
const Supplier = require('../models/Supplier');
const Hospital = require('../models/Hospital');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fetchSupplier = require('../middleware/fetchSupplier'); 

const router = express.Router();
const JWT_SECRET = "SupplierSecret7";

router.post('/register', [
    body('supplierName', 'Enter a valid Supplier Name').isLength({ min: 3 }),
    body('location', 'Enter a valid location').isLength({ min: 3 }),
    body('phone', 'Enter a valid 10-digit phone number').matches(/^[0-9]{10}$/),
    body('password', 'Password must be at least 5 characters').isLength({ min: 5 })
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        const { supplierName, location, phone, password } = req.body;


        let supplier = await Supplier.findOne({ $or: [{ supplierName }, { phone }] });
        if (supplier) return res.status(400).json({ error: "Supplier already exists" });

        const salt = await bcrypt.genSalt(10);
        const secPass = await bcrypt.hash(password, salt);

        supplier = await Supplier.create({
            supplierName,
            location,
            phone,
            password: secPass
        });

     
        const data = { supplier: { id: supplier.id } };
        const authToken = jwt.sign(data, JWT_SECRET);

        res.json({ authToken });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});


router.post('/login', [
    body('supplierName', 'Enter a valid Supplier Name').isLength({ min: 3 }),
    body('password', 'Password cannot be blank').exists()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { supplierName, password } = req.body;

    try {
        let supplier = await Supplier.findOne({ supplierName });
        if (!supplier) return res.status(400).json({ error: "Invalid credentials" });

        const passwordCompare = await bcrypt.compare(password, supplier.password);
        if (!passwordCompare) return res.status(400).json({ error: "Invalid credentials" });

        const data = { supplier: { id: supplier.id } };
        const authToken = jwt.sign(data, JWT_SECRET);

        res.json({ authToken });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

router.get('/getsupplier', fetchSupplier, async (req, res) => {
    try {
        const supplier = await Supplier.findById(req.supplier.id).select("-password");
        res.json(supplier);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

router.put('/supply', fetchSupplier, async (req, res) => {
    const { hospitalName, beds, staff, medicine } = req.body;

    try {
        const hospital = await Hospital.findOne({ hospitalName });
        if (!hospital) return res.status(404).json({ error: "Hospital not found" });

        if (beds !== undefined) hospital.resources.beds += beds;
        if (staff !== undefined) hospital.resources.staff += staff;
        if (medicine) hospital.resources.medicine = medicine;

        await hospital.save();
        res.json({ message: "Resources supplied successfully", resources: hospital.resources });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

module.exports = router;
