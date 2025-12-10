const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');


dotenv.config();


const app = express();
app.use(express.json());
app.use(cors());


// connect to MongoDB (config/db.js reads URI from process.env.MONGO_URI)
connectDB();


app.use('/api/auth', require('./routes/auth'));
app.use('/api/tasks', require('./routes/tasks'));


const PORT = process.env.PORT || 5173;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));