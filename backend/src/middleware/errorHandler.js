const errorHandler = (err, _req, res, _next) => {
  console.error(err);

  if (err.code === 11000) {
    return res.status(409).json({ message: "Duplicate record found in upload" });
  }

  return res.status(500).json({ message: err.message || "Internal server error" });
};

module.exports = errorHandler;
