// Load environment variables from the .env file
require('dotenv').config();

// Import Mongoose so this script can connect to MongoDB
const mongoose = require('mongoose');

// Import the Project model so we can create Project documents
const Project = require('./models/Project');

// Add the starter projects to MongoDB
const seedProjects = async () => {

    try {

        // Connect to MongoDB before adding the projects
        await mongoose.connect(process.env.MONGO_URI);

        // Create the starter projects
        const projects = [
            {
                title: 'Lens of Edu',
                category: 'Software',
                description: 'A platform for exploring the world through experiences, photography, and learning.',
                status: 'In Progress'
            },
            {
                title: 'San Carlos Cacao',
                category: 'Entrepreneurship',
                description: 'A cacao project inspired by family history in Ecuador.',
                status: 'In Progress'
            }
        ];

        // Insert all starter projects into MongoDB
        await Project.insertMany(projects);

        // Confirm that the projects were added
        console.log('Projects seeded successfully');

    } catch (error) {

        // Show the error if something goes wrong
        console.error('Error seeding projects:', error);

    } finally {

        // Disconnect from MongoDB whether the seed succeeds or fails
        await mongoose.disconnect();

    }

};

// Run the seed function
seedProjects();