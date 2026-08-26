// Import Express so we can create routes
const express = require('express');

// Create a router for project-related routes
const router = express.Router();

// Import the Project model so the routes can work with project data
const Project = require('../models/Project');

// GET all projects
router.get('/', async (req, res) => {

    try {

        // Find all projects in MongoDB
        const projects = await Project.find();

        // Send the projects back to the client as JSON
        res.json(projects);

    } catch (error) {

        // Send an error response if something goes wrong
        res.status(500).json({
            message: 'Error fetching projects'
        });

    }

});

// Export the router so index.js can use it
module.exports = router;