const { CustomError } = require("./customError");

const handleError = (error, req, res, next) => {
  if (error instanceof CustomError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message
    });
  }

  return res.status(500).json({
    success: false,
    message: "Something went wrong, please try again!"
  });
};

module.exports = { handleError };