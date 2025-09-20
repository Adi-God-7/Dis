const jwt = require('jsonwebtoken');
const JWT_SECRET = "HospitalSecret7";

const fetchHospital = (req, res, next) => {
    const token = req.header('auth-token');
    if (!token) return res.status(401).json({ error: "Please authenticate using a valid token" });

    try {
        const data = jwt.verify(token, JWT_SECRET);
        req.hospital = data.hospital;
        next();
    } catch (error) {
        res.status(401).json({ error: "Please authenticate using a valid token" });
    }
};

module.exports = fetchHospital;
