const { errorResponse } = require('../utils/apiResponse');

const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });
    
    if (error) {
      const errorMessage = error.details.map(d => d.message).join(', ');
      return errorResponse(res, errorMessage, 400, error.details);
    }
    
    req.body = value;
    next();
  };
};

module.exports = validate;
