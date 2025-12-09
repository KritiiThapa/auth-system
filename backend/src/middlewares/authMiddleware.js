// src/middlewares/authMiddleware.js

import authenticate from "./authenticate.js";
import authorize from "./authorize.js";

// Export as a grouped object (cleaner imports in routes)
export const authMiddleware = {
  authenticate,
  authorize,
};

// Also export individually (flexible)
export { authenticate, authorize };

export default authMiddleware;

