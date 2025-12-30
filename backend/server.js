const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const apiRoutes = require('./routes/api');

const app = express();

app.use(cors());
app.use(express.json());

// --- 🔴 IMPORTANT: NIche apni copied link paste karein ---
// <password> ki jagah apna real password likhna mat bhoolna!
const mongoURI = "mongodb+srv://siddhantshukla2909_db_user:MWQr2QQUfSpczN9o@cluster0.5psyeho.mongodb.net/?appName=Cluster0";

mongoose.connect(mongoURI)
  .then(() => console.log('✅ Cloud MongoDB Connected Successfully!'))
  .catch((err) => {
    console.error('❌ Cloud Connection Error:', err);
  });

app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.send('Flight Management System API is Running...');
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});