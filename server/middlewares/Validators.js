const { json } = require('express')
const joi = require('joi')

const signup = (req, res, next) => {
    const schema = joi.object({
        name: Joi.string().min(3).max(150).required(),
        role: Joi.string().valid('employer', 'job seeker').required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(7).max(150).required(),
    });

    const { error } = schema.validate(req.body)

    if (error) {
        return res.status(400).json({
            message: "Bad Request",
            error,
        })
    }
    next();
}


const signin = (req, res, next) => {
    const schema = joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(3).max(150).required(),
    });

    const { error } = schema.validate(req.body)

    if (error) {
        return res.status(400).json({
            message: "Bad Request",
            error,
        })
    }
    next();
}

module.exports = {
    signup,
    signin,
};