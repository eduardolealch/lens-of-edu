// Load environment variables from the .env file
// Guayaco: "Carga las claves privadas para poder usarlas"
require('dotenv').config();

// Import Mongoose so Node can connect to and work with MongoDB
const mongoose = require('mongoose');

// Import Express to create the backend server
const express = require('express');

// Import CORS so the frontend and backend can talk to each other
// Guayaco: "Dale permiso al frontend para hablar conmigo"
const cors = require('cors');

// Import the project routes
const projectRoutes = require('./routes/projects');

// Import the Journal routes
const journalRoutes = require('./routes/journal');

// Create the Express application
const app = express();

// Allow requests from the frontend
app.use(cors());

// Allow Express to read JSON data sent in request bodies
app.use(express.json());

// Send all /api/projects requests to the project router
app.use('/api/projects', projectRoutes);

// Send all /api/journal requests to the Journal router
app.use('/api/journal', journalRoutes);

// Health route used to check that the API is working
// Guayaco: "Oe API, ¿estás vivo?"
app.get('/api/health', (req, res) => {
    res.json({message: 'Lens of Edu API is running'})
});

// Use the hosting port if provided, otherwise use port 3000
const PORT = process.env.PORT || 3000;

// Connect the backend to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.error('MongoDB connection error:', error);
    });

// Start the backend server and listen for requests
// Guayaco: "Ya estoy abierto, mándame requests"
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});