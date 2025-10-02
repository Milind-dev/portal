const express = require("express");
const {
  getOrganizations,
  postOrganization,
} = require("../controllers/organizationController");
const superAdminAuth = require("../middleware/superAdminAuth");

const router = express.Router();

// GET /api/organizations/        -> list orgs (protected)
router.get("/getOrganization", superAdminAuth, getOrganizations);

// POST /api/organizations/       -> create org (protected)
router.post("/postOrganization", superAdminAuth, postOrganization);

module.exports = router;
