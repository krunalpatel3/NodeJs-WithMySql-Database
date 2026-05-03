const { STATUS } = require("../shared/constants");

module.exports = (req, res, next) => {
  // Format success response
  res.success = (success = STATUS.SUCCESS, message, data = null) => {
    return res.json({ success, message, data });
  };

  // Format error response
  res.error = (message = "error", data = null, status = 500) => {
    return res.status(status).json({
      success: STATUS.ERROR,
      message,
      data,
    });
  };

  next();
};