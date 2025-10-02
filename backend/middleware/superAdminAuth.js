// const jwt = require("jsonwebtoken");

// const superAdminAuth = (req, res, next) => {
//   const authHeader = req.headers.authorization;
//   console.log(authHeader);
//   if (!authHeader)
//     return res.status(401).json({ message: "No token provided" });

//   const token = authHeader.split(" ")[1];
//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     if (decoded.role !== "superadmin") {
//       return res.status(403).json({ message: "Forbidden" });
//     }
//     req.user = decoded;
//     next();
//   } catch (err) {
//     return res.status(401).json({ message: "Invalid token" });
//   }
// };

// module.exports = superAdminAuth;

const jwt = require("jsonwebtoken");

const superAdminAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "superadmin") {
      return res.status(403).json({ message: "Forbidden" });
    }
    req.superadmin = decoded; // ✅ match your controllers
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = superAdminAuth;
