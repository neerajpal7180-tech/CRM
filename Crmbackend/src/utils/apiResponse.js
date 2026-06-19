const successResponse = (res, message, data = {}, statusCode = 200) => {
  const baseResponse = {
    success: true,
    message,
    data
  };

  // Merge keys from data into the root object for frontend compatibility.
  // E.g., so response.data.user or response.data.data and response.data.total work directly.
  const mergedResponse = {
    ...baseResponse
  };

  if (data && typeof data === 'object' && !Array.isArray(data)) {
    Object.keys(data).forEach(key => {
      if (key !== 'success' && key !== 'message') {
        mergedResponse[key] = data[key];
      }
    });
  }

  return res.status(statusCode).json(mergedResponse);
};

const errorResponse = (res, message, statusCode = 500, errors = null) => {
  const response = {
    success: false,
    message
  };
  
  if (errors) {
    response.errors = errors;
  }
  
  return res.status(statusCode).json(response);
};

module.exports = {
  successResponse,
  errorResponse
};
