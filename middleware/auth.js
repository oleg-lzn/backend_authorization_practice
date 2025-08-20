const authService = require("../services/authService");

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Access token required" });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    const decoded = authService.verifyToken(token);

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "Authentication required" });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    next();
  };
};

const authorizeSelfOrAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: "Authentication required" });
  }

  const requestedUserId = req.params.id || req.body.userId;

  // Convert both IDs to strings for comparison to handle type mismatches
  const userTokenId = String(req.user.id);
  const requestedId = String(requestedUserId);

  if (req.user.role === "admin" || userTokenId === requestedId) {
    next();
  } else {
    return res.status(403).json({ error: "Insufficient permissions" });
  }
};

module.exports = {
  authenticate,
  authorize,
  authorizeSelfOrAdmin,
};
