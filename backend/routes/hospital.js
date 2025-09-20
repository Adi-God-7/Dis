const express = require('express');
const Hospital = require('../models/Hospital');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fetchHospital = require('../middleware/fetchHospital');
const fetchSupplier = require('../middleware/fetchSupplier'); 

const router = express.Router();
const JWT_SECRET = "HospitalSecret7";


router.post('/register', [
    body('hospitalName').isLength({ min: 3 }),
    body('location').isLength({ min: 3 }),
    body('phone').matches(/^[0-9]{10}$/).withMessage("Enter a valid 10-digit phone number"),
    body('password').isLength({ min: 5 }),
    body('resources.beds').optional().isInt({ min: 0 }).withMessage("Beds must be a non-negative number"),
    body('resources.staff').optional().isInt({ min: 0 }).withMessage("Staff must be a non-negative number"),
    body('resources.medicine').optional().isString()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        let hospital = await Hospital.findOne({ hospitalName: req.body.hospitalName });
        if (hospital) return res.status(400).json({ error: "Hospital already exists" });

        const salt = await bcrypt.genSalt(10);
        const secPass = await bcrypt.hash(req.body.password, salt);

        hospital = await Hospital.create({
            hospitalName: req.body.hospitalName,
            location: req.body.location,
            phone: req.body.phone,
            password: secPass,
            resources: {
                beds: req.body.resources?.beds || 0,
                staff: req.body.resources?.staff || 0,
                medicine: req.body.resources?.medicine || "Good"
            }
        });

        const data = { hospital: { id: hospital.id } };
        const authToken = jwt.sign(data, JWT_SECRET);
        res.json({ authToken });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});


router.post('/login', [
    body('hospitalName').isLength({ min: 3 }),
    body('password').exists()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { hospitalName, password } = req.body;

    try {
        let hospital = await Hospital.findOne({ hospitalName });
        if (!hospital) return res.status(400).json({ error: "Invalid credentials" });

        const passwordCompare = await bcrypt.compare(password, hospital.password);
        if (!passwordCompare) return res.status(400).json({ error: "Invalid credentials" });

        const data = { hospital: { id: hospital.id } };
        const authToken = jwt.sign(data, JWT_SECRET);
        res.json({ authToken });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

router.post('/gethospital', fetchHospital, async (req, res) => {
    try {
        const hospital = await Hospital.findById(req.hospital.id).select("-password");
        res.json(hospital);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

router.get('/resources', fetchHospital, async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.hospital.id);
    if(!hospital) return res.status(404).json({ error: "Hospital not found" });
    res.json({ resources: hospital.resources });
  } catch(err) {
    console.error(err.message);
    res.status(500).send("Internal Server Error");
  }
});

router.put('/updateresources', fetchHospital, async (req, res) => {
    const { beds, staff, medicine } = req.body;
    try {
        const hospital = await Hospital.findById(req.hospital.id);
        if (!hospital) return res.status(404).json({ error: "Hospital not found" });

        if (beds !== undefined) hospital.resources.beds = beds;
        if (staff !== undefined) hospital.resources.staff = staff;
        if (medicine !== undefined) hospital.resources.medicine = medicine;

        await hospital.save();
        res.json({ message: "Resources updated successfully", resources: hospital.resources });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

router.put('/bookbed', fetchHospital, async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.hospital.id);
    if(!hospital) return res.status(404).json({ error: "Hospital not found" });

    if(hospital.resources.beds <= 0) {
      return res.json({ message: "All beds are full!" });
    }

    hospital.resources.beds -= 1;
    await hospital.save();
    res.json({ message: "Bed booked!", bedsLeft: hospital.resources.beds });
  } catch(err) {
    console.error(err.message);
    res.status(500).send("Internal Server Error");
  }
});

router.put('/supplyByName', fetchSupplier , async (req, res) => {
    const { hospitalName, beds, staff, medicine } = req.body;

    try {
        const hospital = await Hospital.findOne({ hospitalName });
        if (!hospital) return res.status(404).json({ error: "Hospital not found" });

        if (beds !== undefined) hospital.resources.beds += beds;
        if (staff !== undefined) hospital.resources.staff = staff;
        if (medicine !== undefined) hospital.resources.medicine = medicine;

        await hospital.save();
        res.json({ message: "Resources supplied successfully", hospital });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

module.exports = router;
