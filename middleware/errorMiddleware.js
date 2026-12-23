const errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || "Server error";

  if (err.name === "ValidationError") {
    status = 400;}
  if (err.name === "CastError") {
    status = 400;
    message = "Invalid value for " + err.path;
}
  res.status(status).json({ success: false, message, data: {} });
};

module.exports = errorHandler;
