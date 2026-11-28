// middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  // PostgreSQL unique constraint violation
  if (err.code === "23505") {
    return res.status(409).json({
      error: "Duplicate record already exists.",
    });
  }

  // PostgreSQL foreign key violation
  if (err.code === "23503") {
    return res.status(400).json({
      error: "Invalid reference.",
    });
  }

  res.status(500).json({
    error: "Internal server error.",
  });
};

module.exports = errorHandler;