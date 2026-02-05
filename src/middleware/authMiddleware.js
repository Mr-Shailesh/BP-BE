const { verifyToken } = require("../utils/jwt");

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message:
          "No token provided. Please include Authorization header with Bearer token.",
      });
    }

    const token = authHeader.substring(7);

    const decoded = verifyToken(token);

    req.userId = decoded.id;

    next();
  } catch (error) {
    if (error.message === "Token has expired") {
      return res.status(401).json({
        success: false,
        message: "Token has expired. Please log in again.",
      });
    }

    if (error.message === "Invalid token") {
      return res.status(401).json({
        success: false,
        message: "Invalid token. Authorization failed.",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Authentication failed.",
      error: error.message,
    });
  }
};

module.exports = authMiddleware;
