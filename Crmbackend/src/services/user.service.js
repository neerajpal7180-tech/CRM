const User = require('../models/User');
const RefreshToken = require('../models/RefreshToken');
const { getPaginationMetadata } = require('../utils/pagination');

class UserService {
  async createUser(data) {
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
      throw { statusCode: 400, message: 'Email is already in use' };
    }
    return await User.create(data);
  }

  async getUsers(query) {
    const page = parseInt(query.page, 10) || 1;
    const limit = parseInt(query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const filter = {};

    // Search filter (name or email)
    if (query.search) {
      filter.$or = [
        { name: { $regex: query.search, $options: 'i' } },
        { email: { $regex: query.search, $options: 'i' } }
      ];
    }

    // Role filter (roles may be stored in either upper or lower case)
    if (query.role) {
      filter.role = { $in: [query.role.toLowerCase(), query.role.toUpperCase()] };
    }

    const total = await User.countDocuments(filter);
    const users = await User.find(filter)
      .select('-password')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const pagination = getPaginationMetadata(total, page, limit);

    return { users, pagination };
  }

  async getUserById(id) {
    const user = await User.findById(id).select('-password');
    if (!user) {
      throw { statusCode: 404, message: 'User not found' };
    }
    return user;
  }

  async updateUser(id, data) {
    const user = await User.findById(id);
    if (!user) {
      throw { statusCode: 404, message: 'User not found' };
    }

    if (data.email && data.email !== user.email) {
      const existingUser = await User.findOne({ email: data.email });
      if (existingUser) {
        throw { statusCode: 400, message: 'Email is already in use' };
      }
    }

    // Update fields
    Object.keys(data).forEach((key) => {
      user[key] = data[key];
    });

    await user.save();

    // Return user without password
    const updatedUser = user.toObject();
    delete updatedUser.password;
    return updatedUser;
  }

  async deleteUser(id) {
    const user = await User.findById(id);
    if (!user) {
      throw { statusCode: 404, message: 'User not found' };
    }

    await User.findByIdAndDelete(id);
    await RefreshToken.deleteMany({ userId: id });
    return user;
  }
}

module.exports = new UserService();
