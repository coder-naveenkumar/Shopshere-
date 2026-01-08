const mongoose = require('mongoose');

// This defines the structure of a User in your database
const UserSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true  // This prevents two people from using the same email
    },
    password: { 
        type: String, 
        required: true 
    },
    date: {
        type: Date,
        default: Date.now // Automatically records when the user joined
    }
});

// Export the model so the 'auth.js' file can use it to create new users
module.exports = mongoose.model('User', UserSchema);