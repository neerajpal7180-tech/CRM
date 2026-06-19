const User = require('../models/User');
const RefreshToken = require('../models/RefreshToken');
const generateAccessToken = require('../utils/generateAccessToken');
const generateRefreshToken = require('../utils/generateRefreshToken');
const jwt = require('jsonwebtoken');

class AuthService {
  async login(email, password) {
    const user = await User.findOne({ email });
    if (!user) {
      throw { statusCode: 401, message: 'Invalid credentials' };
    }

    if (!user.isActive) {
      throw { statusCode: 403, message: 'Account is deactivated' };
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw { statusCode: 401, message: 'Invalid credentials' };
    }

    const accessToken = generateAccessToken(user);
    const refreshTokenValue = generateRefreshToken(user);

    // Save refresh token to DB
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7);

    await RefreshToken.create({
      token: refreshTokenValue,
      userId: user._id,
      expiryDate
    });

    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive
    };

    return {
      accessToken,
      refreshToken: refreshTokenValue,
      user: userResponse
    };
  }

  async refresh(token) {
    if (!token) {
      throw { statusCode: 400, message: 'Refresh token is required' };
    }

    const savedToken = await RefreshToken.findOne({ token });
    if (!savedToken) {
      throw { statusCode: 401, message: 'Refresh token is not in database' };
    }

    // Check expiry
    if (savedToken.expiryDate.getTime() < new Date().getTime()) {
      await RefreshToken.findByIdAndDelete(savedToken._id);
      throw { statusCode: 401, message: 'Refresh token was expired. Please make a new signin request' };
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    } catch (err) {
      await RefreshToken.findByIdAndDelete(savedToken._id);
      throw { statusCode: 401, message: 'Invalid refresh token' };
    }

    const user = await User.findById(decoded.id);
    if (!user || !user.isActive) {
      await RefreshToken.findByIdAndDelete(savedToken._id);
      throw { statusCode: 401, message: 'User not found or deactivated' };
    }

    // Generate new pair (Token rotation)
    const newAccessToken = generateAccessToken(user);
    const newRefreshTokenValue = generateRefreshToken(user);

    // Update refresh token in DB
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7);

    await RefreshToken.findByIdAndDelete(savedToken._id);
    await RefreshToken.create({
      token: newRefreshTokenValue,
      userId: user._id,
      expiryDate
    });

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshTokenValue
    };
  }

  async logout(token) {
    if (!token) return;
    await RefreshToken.deleteOne({ token });
  }
}

module.exports = new AuthService();
