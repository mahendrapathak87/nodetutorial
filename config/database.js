const mongoose = require('mongoose');

const connectDb = async() => {
    await mongoose.connect("mongodb+srv://user:pass@cluster0.1cpdnpo.mongodb.net/")
}

module.exports = connectDb;