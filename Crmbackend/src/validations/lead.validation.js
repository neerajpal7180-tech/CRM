const Joi = require('joi');
const LEAD_STATUS = require('../constants/leadStatus');

const createLeadSchema = Joi.object({
  name: Joi.string().trim().required().messages({
    'any.required': 'Name is required'
  }),
  companyName: Joi.string().trim(),
  company: Joi.string().trim(),
  email: Joi.string().email().trim().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required'
  }),
  phone: Joi.string().trim().required().messages({
    'any.required': 'Phone number is required'
  }),
  source: Joi.string().trim().allow('').default('Manual'),
  status: Joi.string().valid(...Object.values(LEAD_STATUS)).default(LEAD_STATUS.NEW),
  priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH', 'low', 'medium', 'high').default('MEDIUM'),
  value: Joi.number().min(0).default(0),
  notes: Joi.string().allow('').default(''),
  assignedTo: Joi.string().regex(/^[0-9a-fA-F]{24}$/).allow(null, '').messages({
    'string.pattern.base': 'assignedTo must be a valid MongoDB ObjectId'
  })
}).or('companyName', 'company');

const updateLeadSchema = Joi.object({
  name: Joi.string().trim(),
  companyName: Joi.string().trim(),
  company: Joi.string().trim(),
  email: Joi.string().email().trim(),
  phone: Joi.string().trim(),
  source: Joi.string().trim(),
  status: Joi.string().valid(...Object.values(LEAD_STATUS)),
  priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH', 'low', 'medium', 'high'),
  value: Joi.number().min(0),
  notes: Joi.string().allow(''),
  assignedTo: Joi.string().regex(/^[0-9a-fA-F]{24}$/).allow(null, '').messages({
    'string.pattern.base': 'assignedTo must be a valid MongoDB ObjectId'
  })
});

const changeStatusSchema = Joi.object({
  status: Joi.string().valid(...Object.values(LEAD_STATUS)).required().messages({
    'any.required': 'Status is required',
    'any.only': 'Invalid status value'
  })
});

const addCommentSchema = Joi.object({
  comment: Joi.string().trim(),
  content: Joi.string().trim()
}).or('comment', 'content');

module.exports = {
  createLeadSchema,
  updateLeadSchema,
  changeStatusSchema,
  addCommentSchema
};
