const Organization = require("../userModel/organizationModel");

const getAllOrganizations = async () => {
  return await Organization.find().populate("createdBy", "name email -_id");
};

const createOrganization = async (data) => {
  // data should include name (required). createdBy can be ObjectId or omitted.
  const org = new Organization(data);
  return await org.save();
};

module.exports = { getAllOrganizations, createOrganization };
