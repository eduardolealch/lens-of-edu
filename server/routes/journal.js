// Import Express so we can create Journal routes
const express = require('express');

// Create a router for Journal-related routes
const router = express.Router();

// Import the Journal model so the routes can work with Journal data
const Journal = require('../models/Journal');

// GET all published Journal stories
router.get('/', async (req, res) => {

    try {

        // Find all Journal stories that are published
        const stories = await Journal.find({
            status: 'published'
        });

        // Send the published stories back to the client as JSON
        res.json(stories);

    } catch (error) {

        // Send an error response if something goes wrong
        res.status(500).json({
            message: 'Error fetching Journal stories'
        });

    }

});

// POST a new Journal story
router.post('/', async (req, res) => {

    try {

        // Create a new Journal story using the data sent in the request body
        const story = await Journal.create(req.body);

        // Send the created story back with a 201 Created status
        res.status(201).json(story);

    } catch (error) {

        // Send a bad request response if the Journal data is invalid
        res.status(400).json({
            message: 'Error creating Journal story'
        });

    }

});


// GET one published Journal story by its slug
router.get('/:slug', async (req, res) => {

    try {

        // Find one published Journal story that matches the slug in the URL
        const story = await Journal.findOne({
            slug: req.params.slug,
            status: 'published'
        });

        // If no story is found, send a 404 response
        if (!story) {
            return res.status(404).json({
                message: 'Journal story not found'
            });
        }

        // Send the Journal story back to the client as JSON
        res.json(story);

    } catch (error) {

        // Send an error response if something goes wrong
        res.status(500).json({
            message: 'Error fetching Journal story'
        });

    }

});

// Export the router so index.js can use it
module.exports = router;