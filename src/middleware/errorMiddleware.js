const errorMiddleware = (err, req, res, next) => {
  console.error("Error:", err);

  const error = {
    statusCode: err.statusCode || 500,
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  };

  if (err.name === "CastError") {
    error.statusCode = 400;
    error.message = "Invalid ID format";
  }

  if (err.name === "ValidationError") {
    error.statusCode = 400;
    error.message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
  }

  if (err.code === 11000) {
    error.statusCode = 400;
    const field = Object.keys(err.keyPattern)[0];
    error.message = `${field} already exists`;
  }

  if (err.name === "JsonWebTokenError") {
    error.statusCode = 401;
    error.message = "Invalid token";
  }

  if (err.name === "TokenExpiredError") {
    error.statusCode = 401;
    error.message = "Token expired";
  }

  res.status(error.statusCode).json({
    success: false,
    ...error,
  });
};

module.exports = errorMiddleware;
