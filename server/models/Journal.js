// Import Mongoose so we can create the Journal schema and model
const mongoose = require('mongoose');

// Define what a Journal document should look like
const journalSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    subtitle: String,
    slug: {
        type: String,
        required: true,
        unique: true
    },
    location: String,
    date: Date,
    category: {
        type: String,
        required: true
    },
    coverImage: String,
    introduction: String,
    decode: String,
    principle: {
        name: String,
        content: String
    },
    engineerLife: String,
    status: {
        type: String,
        enum: ['draft', 'published'],
        default: 'draft'
    },
    publishedAt: Date
}, {
    timestamps: true
});

// Create the Journal model using the journal schema
const Journal = mongoose.model('Journal', journalSchema);

// Export the Journal model so other files can use it
module.exports = Journal;