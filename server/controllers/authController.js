const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/apiResponse');
const { signAccessToken, signRefreshToken } = require('../utils/jwt');

const cookieConfig = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax'
};

exports.register = asyncHandler(async (req, res) => {
  const existing = await User.findOne({ email: req.body.email });
  if (existing) return sendResponse(res, { statusCode: 409, success: false, message: 'Email already exists' });

  const password = await bcrypt.hash(req.body.password, 10);
  const user = await User.create({ ...req.body, password });
  return sendResponse(res, { statusCode: 201, message: 'Registered successfully', data: { user: { id: user._id, email: user.email, role: user.role } } });
});

exports.login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return sendResponse(res, { statusCode: 401, success: false, message: 'Invalid credentials' });
  }

  const payload = { id: user._id, role: user.role };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  user.refreshToken = refreshToken;
  await user.save();
  res.cookie('refreshToken', refreshToken, { ...cookieConfig, maxAge: 7 * 24 * 3600 * 1000 });

  return sendResponse(res, { message: 'Login successful', data: { accessToken, user: { id: user._id, name: user.name, email: user.email, role: user.role } } });
});

exports.refresh = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) return sendResponse(res, { statusCode: 401, success: false, message: 'Missing refresh token' });

  const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  const user = await User.findById(decoded.id);
  if (!user || user.refreshToken !== token) return sendResponse(res, { statusCode: 401, success: false, message: 'Invalid refresh token' });

  const accessToken = signAccessToken({ id: user._id, role: user.role });
  return sendResponse(res, { message: 'Token refreshed', data: { accessToken } });
});

exports.logout = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken;
  if (token) {
    const decoded = jwt.decode(token);
    if (decoded?.id) await User.findByIdAndUpdate(decoded.id, { refreshToken: null });
  }
  res.clearCookie('refreshToken', cookieConfig);
  return sendResponse(res, { message: 'Logged out successfully' });
});

exports.me = asyncHandler(async (req, res) => sendResponse(res, { data: { user: req.user } }));
