const User = require("../userModel/user");

const getAllUsers = async () => {
  return await User.find({}, "-password"); // exclude password for security
};

module.exports = { getAllUsers };
