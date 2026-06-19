const userService = require('../services/user.service');
const { successResponse } = require('../utils/apiResponse');

const createUser = async (req, res, next) => {
  try {
    const user = await userService.createUser(req.body);
    const userObj = user.toObject();
    delete userObj.password;
    
    // Support frontend model matching
    userObj.id = userObj._id;

    return successResponse(res, 'User created successfully', userObj, 201);
  } catch (error) {
    next(error);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const { users, pagination } = await userService.getUsers(req.query);
    
    const formattedUsers = users.map(u => {
      const uObj = u.toObject();
      uObj.id = uObj._id;
      return uObj;
    });

    return successResponse(res, 'Users fetched successfully', {
      data: formattedUsers,
      total: pagination.totalItems,
      pagination
    });
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    const userObj = user.toObject();
    userObj.id = userObj._id;
    return successResponse(res, 'User fetched successfully', userObj);
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);
    user.id = user._id;
    return successResponse(res, 'User updated successfully', user);
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    await userService.deleteUser(req.params.id);
    return successResponse(res, 'User deleted successfully', {});
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
};
