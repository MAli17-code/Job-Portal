const mongoose = require('mongoose')
const Usermodel = require('./Usermodel')
const { string } = require('joi')

const Jobschema = new mongoose.Schema({
    title: String,
    description: String,
    company: String,
    salary: String,
    location: String,
    createdAt: { type: Date, default: Date.now }
})
const Jobmodel = new mongoose.model("Jobdesciption", Jobschema)
module.exports = Jobmodel