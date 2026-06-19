const Joi = require('joi');
const ROLES = require('../constants/roles');

const createUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).required().messages({
    'string.min': 'Name must be at least 2 characters long',
    'any.required': 'Name is required'
  }),
  email: Joi.string().email().trim().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required'
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'Password must be at least 6 characters long',
    'any.required': 'Password is required'
  }),
  role: Joi.string().valid(...Object.values(ROLES)).messages({
    'any.only': 'Role is invalid'
  }),
  isActive: Joi.boolean().default(true)
});

const updateUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).messages({
    'string.min': 'Name must be at least 2 characters long'
  }),
  email: Joi.string().email().trim().messages({
    'string.email': 'Please provide a valid email address'
  }),
  password: Joi.string().min(6).messages({
    'string.min': 'Password must be at least 6 characters long'
  }),
  role: Joi.string().valid(...Object.values(ROLES)).messages({
    'any.only': 'Role is invalid'
  }),
  isActive: Joi.boolean()
});

module.exports = {
  createUserSchema,
  updateUserSchema
};
