const notFound = (req, res, next) => {
  console.log(req);
  res.status(404).send("Route doesn't exist!");
};

const logRequest = (req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url}`);
  next();
};

module.exports = { notFound, logRequest };

module.exports = { notFound, logRequest };