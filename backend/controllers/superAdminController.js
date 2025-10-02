const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const SuperAdmin = require("../userModel/superAdminModel");
const OTP = require("../userModel/otp");

const logger = require("../log/logger");
const {
  createOrganization,
  getAllOrganizations,
} = require("../services/organizationService");
// const {
//   getAllOrganizations,
//   createOrganization,
// } = require("../");

// Superadmin login → generate OTP
// const superAdminLogin = async (req, res) => {
//   const { email, password } = req.body;
//   console.log("1111", email, password);
//   const admin = await SuperAdmin.findOne({ email });
//   console.log(process.env.SUPERADMIN_EMAIL, process.env.SUPERADMIN_PASSWORD);

//   if (!admin) return res.status(404).json({ message: "Superadmin not found" });

//   // const isMatch = await bcrypt.compare(password, admin.password);
//   const isMatch = "Admin@123";

//   if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

//   const otpCode = crypto.randomInt(100000, 999999).toString();
//   await OTP.create({
//     email,
//     otp: otpCode,
//     expiresAt: new Date(Date.now() + 5 * 60 * 1000),
//   });

//   return res.json({
//     message: "Login successful, please verify OTP",
//     otp: otpCode,
//   });
// };

const superAdminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    // console.log("email", email, password);

    const admin = await SuperAdmin.findOne({ email });
    console.log("admin", admin);
    if (!admin)
      return res.status(404).json({ message: "Superadmin not found" });

    // const isMatch = await bcrypt.compare(password, admin.password);
    const isMatch = await bcrypt.compare(password, admin.password);

    // console.log("isMatch", isMatch, password, admin.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    // console.log("isMatch", isMatch);

    const token = jwt.sign(
      { email, role: "superadmin", id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Generate OTP
    const otpCode = crypto.randomInt(100000, 999999).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // define it here

    await OTP.create({
      email,
      otp: otpCode,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 mins
    });

    return res.json({
      message: "Login successful, please verify OTP",
      otp: otpCode, // ❌ remove in production, send via email/SMS
      expiresAt,
      token: token,
      success: true,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Verify OTP → return JWT
// const verifyOtp = async (req, res) => {
//   try {
//     const { email, otp } = req.body;

//     // Remove expired OTPs first
//     await OTP.deleteMany({ expiresAt: { $lt: new Date() } });

//     const record = await OTP.findOne({ email, otp });
//     if (!record)
//       return res.status(400).json({ message: "Invalid or expired OTP" });

//     await OTP.deleteMany({ email }); // clear all OTPs for this email

//     const token = jwt.sign(
//       { email, role: "superadmin", id: record._id },
//       process.env.JWT_SECRET,
//       { expiresIn: "1h" }
//     );

//     return res.json({ message: "OTP verified successfully", token });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };
const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Remove expired OTPs first
    await OTP.deleteMany({ expiresAt: { $lt: new Date() } });

    const record = await OTP.findOne({ email, otp });
    if (!record)
      return res.status(400).json({ message: "Invalid or expired OTP" });

    // Clear OTPs for this email
    await OTP.deleteMany({ email });

    const token = jwt.sign(
      { email, role: "superadmin", id: record._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // ✅ Reuse the same token that was generated at login
    return res.json({
      message: "OTP verified successfully",
      // token: record.token,
      token: token,
      status: true,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const getOrganizations = async (req, res) => {
  try {
    const organizations = await getAllOrganizations();
    logger.info("Fetched organizations", { count: organizations.length });

    return res.json({
      count: organizations.length,
      organizations,
    });
  } catch (err) {
    console.error("❌ Error fetching organizations:", err);
    logger.error("Error fetching organizations", { error: err });
    res.status(500).json({ message: "Failed to fetch organizations" });
  }
};

const postOrganization = async (req, res) => {
  try {
    const { name, address, industry } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Organization name is required" });
    }

    const createdBy = req.superadmin?.id;

    const org = await createOrganization({
      name,
      address,
      industry,
      createdBy,
    });
    console.log("org", org);

    logger.info("Created organization", { id: org._id, createdBy });
    return res.status(201).json(org);
  } catch (err) {
    logger.error("Error creating organization", { error: err.message });
    return res.status(500).json({ message: "Failed to create organization" });
  }
};

// const postOrganization = async (req, res) => {
//   try {
//     const { name, address, industry } = req.body;
//     if (!name)
//       return res.status(400).json({ message: "Organization name is required" });

//     // If superadminAuth sets req.superadmin (JWT payload), attach as createdBy if you want
//     const createdBy =
//       req.superadmin && req.superadmin.id ? req.superadmin.id : undefined;

//     const org = await createOrganization({
//       name,
//       address,
//       industry,
//       createdBy,
//     });
//     logger.info("Created organization", { id: org._id, createdBy });
//     res.status(201).json(org);
//   } catch (err) {
//     logger.error("Error creating organization", { error: err.message });
//     res.status(500).json({ message: "Failed to create organization" });
//   }
// };

module.exports = {
  superAdminLogin,
  verifyOtp,
  getOrganizations,
  postOrganization,
};
