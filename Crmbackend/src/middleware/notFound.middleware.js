const { errorResponse } = require('../utils/apiResponse');

const notFound = (req, res, next) => {
  return errorResponse(res, `Route Not Found - ${req.originalUrl}`, 404);
};

module.exports = notFound;
