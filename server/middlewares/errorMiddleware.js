const { sendResponse } = require('../utils/apiResponse');

const errorMiddleware = (err, req, res, next) => {
  console.error(err);
  return sendResponse(res, {
    statusCode: err.statusCode || 500,
    success: false,
    message: err.message || 'Internal Server Error'
  });
};

module.exports = errorMiddleware;
