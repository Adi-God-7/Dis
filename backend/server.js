const express = require('express');
const supplierRoutes = require('./routes/supplier');

const connectToMongo = require('./db');
const hospitalRoutes = require('./routes/hospital');

const app = express();
const PORT = 5000;


connectToMongo();


app.use(express.json());


app.use('/api/hospital', hospitalRoutes);

app.use('/api/supplier', supplierRoutes);



app.get('/', (req, res) => {
    res.send("Hospital Resource Management API is running");
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});

