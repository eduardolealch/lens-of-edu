// Import Mongoose so we can create the Project schema and model
const mongoose = require('mongoose');

// Define what a Project document should look like
const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    description: String,
    status: {
        type: String,
        enum: ['Draft', 'In Progress', 'Completed']
    }
});

// Create the Project model using the project schema
const Project = mongoose.model('Project', projectSchema);

// Export the Project model so other files can use it
module.exports = Project;