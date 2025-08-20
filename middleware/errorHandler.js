const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  // Default error
  let error = {
    message: err.message || "Internal Server Error",
    statusCode: err.statusCode || 500,
  };

  // Handle specific error types
  if (err.name === "ValidationError") {
    error.statusCode = 400;
    error.message = "Validation Error";
  } else if (err.name === "CastError") {
    error.statusCode = 400;
    error.message = "Invalid ID format";
  } else if (err.code === 11000) {
    error.statusCode = 400;
    error.message = "Duplicate field value";
  } else if (err.name === "JsonWebTokenError") {
    error.statusCode = 401;
    error.message = "Invalid token";
  } else if (err.name === "TokenExpiredError") {
    error.statusCode = 401;
    error.message = "Token expired";
  }

  res.status(error.statusCode).json({
    success: false,
    error: error.message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

module.exports = { errorHandler };
