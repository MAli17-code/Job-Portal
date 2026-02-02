const { now } = require('mongoose');
const mongoose = require('mongoose')


const Userschema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String,
    createdAt: {
        type: Date,
        default: now
    }
})

const Usermodel = new mongoose.model('users', Userschema)

module.exports = Usermodel;