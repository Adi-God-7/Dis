const jwt = require('jsonwebtoken');

const JWT_SECRET = "SupplierSecret7"; 

const fetchSupplier = (req, res, next) => {
    let token = req.header('auth-token');
    if (!token) {
        const authHeader = req.header('Authorization');
        if (authHeader && authHeader.startsWith("Bearer ")) {
            token = authHeader.replace("Bearer ", "");
        }
    }

    if (!token) {
        return res.status(401).json({ error: "Please authenticate using a valid token" });
    }

    try {
        const data = jwt.verify(token, JWT_SECRET);
        req.supplier = data.supplier; 
        next();
    } catch (error) {
        console.error("JWT verification failed:", error.message);
        res.status(401).json({ error: "Please authenticate using a valid token" });
    }
};

module.exports = fetchSupplier;
