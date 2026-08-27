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

// CREATE a new project
router.post('/', async (req, res) => {

    try {

        // Create a new project using the data sent in the request body
        const project = await Project.create(req.body);

        // Send the newly created project back to the client
        res.status(201).json(project);

    } catch (error) {

        // Send an error response if the project cannot be created
        res.status(400).json({
            message: 'Error creating project'
        });

    }

});

// UPDATE an existing project
router.patch('/:id', async (req, res) => {

    try {

        // Find the project by its ID and update it with the new data
        const project = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        // Send the updated project back to the client
        res.json(project);

    } catch (error) {

        // Send an error response if the project cannot be updated
        res.status(500).json({
            message: 'Error updating project'
        });

    }

});

// DELETE an existing project
router.delete('/:id', async (req, res) => {

    try {

        // Find the project by its ID and delete it
        const project = await Project.findByIdAndDelete(req.params.id);

        // Send the deleted project back to the client
        res.json(project);

    } catch (error) {

        // Send an error response if the project cannot be deleted
        res.status(500).json({
            message: 'Error deleting project'
        });

    }

});

// Export the router so index.js can use it
module.exports = router;