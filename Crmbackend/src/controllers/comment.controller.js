const leadService = require('../services/lead.service');
const { successResponse } = require('../utils/apiResponse');

const getComments = async (req, res, next) => {
  try {
    const comments = await leadService.getComments(req.params.id);
    return successResponse(res, 'Comments fetched successfully', comments);
  } catch (error) {
    next(error);
  }
};

const addComment = async (req, res, next) => {
  try {
    const comment = await leadService.addComment(req.params.id, req.body, req.user._id);
    return successResponse(res, 'Comment added successfully', comment, 201);
  } catch (error) {
    next(error);
  }
};

const deleteComment = async (req, res, next) => {
  try {
    await leadService.deleteComment(req.params.id);
    return successResponse(res, 'Comment deleted successfully', {});
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getComments,
  addComment,
  deleteComment
};
