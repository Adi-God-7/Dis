const express = require("express");
const connectToMongo = require("./db");

connectToMongo(); 

const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json());

app.use('/api/hospital', require('./routes/hospital'))
app.use('/api/supplier', require('./routes/supplier'))

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
