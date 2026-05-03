const { createCustomError } = require("./customError");

const tryCatchWrapper = (func) => {
  return async (req, res, next) => {
    try {
      await func(req, res, next);
    } catch (error) {
      next(createCustomError((error?.sqlMessage ?? error?.message) || "Something went wrong", error?.statusCode || 400));
    }
  };
};

module.exports = { tryCatchWrapper };