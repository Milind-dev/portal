const express = require("express");
const {
  superAdminLogin,
  verifyOtp,
  getOrganizations,
  postOrganization,
} = require("../controllers/superAdminController");
// const {
//   getOrganizations,
//   postOrganization,
// } = require("../controllers/organizationController");
const superAdminAuth = require("../middleware/superAdminAuth");
// const { getUsers } = require("../controllers/userController");
// const { getOrganizations } = require("../controllers/organizationController");

// const superAdminAuth = require("../middleware/superAdminAuth");

const router = express.Router();

router.post("/login", superAdminLogin);
router.post("/verify-otp", verifyOtp);
// router.get("/getorganization", superAdminAuth, getOrganizations);
router.get("/getOrganization", superAdminAuth, getOrganizations);

// POST /api/organizations/       -> create org (protected)
// router.post("/postOrganization", superAdminAuth, postOrganization);
router.post("/organization", superAdminAuth, postOrganization);

module.exports = router;
