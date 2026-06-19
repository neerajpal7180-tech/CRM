const dashboardService = require('../services/dashboard.service');
const { successResponse } = require('../utils/apiResponse');

const getStats = async (req, res, next) => {
  try {
    const stats = await dashboardService.getStats();
    return successResponse(res, 'Dashboard statistics fetched successfully', stats);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStats
};
