const logger = require("../log/logger");
const {
  getAllOrganizations,
  createOrganization,
} = require("../services/organizationService");

const getOrganizations = async (req, res) => {
  console.log("getorganization");
  try {
    const organizations = await getAllOrganizations();
    logger.info("Fetched organizations", { count: organizations.length });
    res.json(organizations);
  } catch (err) {
    logger.error("Error fetching organizations", { error: err.message });
    res.status(500).json({ message: "Failed to fetch organizations" });
  }
};

const postOrganization = async (req, res) => {
  try {
    const { name, address, industry } = req.body;
    if (!name)
      return res.status(400).json({ message: "Organization name is required" });

    // If superadminAuth sets req.superadmin (JWT payload), attach as createdBy if you want
    const createdBy =
      req.superadmin && req.superadmin.id ? req.superadmin.id : undefined;

    const org = await createOrganization({
      name,
      address,
      industry,
      createdBy,
    });
    logger.info("Created organization", { id: org._id, createdBy });
    res.status(201).json(org);
  } catch (err) {
    logger.error("Error creating organization", { error: err.message });
    res.status(500).json({ message: "Failed to create organization" });
  }
};

module.exports = { getOrganizations, postOrganization };
