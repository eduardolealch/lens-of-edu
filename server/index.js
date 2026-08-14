// Import Express to create the backend server
const express = require('express');

// Import CORS so the frontend and backend can talk to each other
// Guayaco: "Dale permiso al frontend para hablar conmigo"
const cors = require('cors');

// Create the Express application
const app = express();

// Allow requests from the frontend
app.use(cors());

// Health route used to check that the API is working
// Guayaco: "Oe API, ¿estás vivo?"
app.get('/api/health', (req, res) => {
    res.json({message: 'Lens of Edu API is running'})
});

// Use the hosting port if provided, otherwise use port 3000
const PORT = process.env.PORT || 3000;

// Start the backend server and listen for requests
// Guayaco: "Ya estoy abierto, mándame requests"
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});