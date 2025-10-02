const logger = require("../log/logger");
const { getAllUsers } = require("../services/userService");

const getUsers = async (req, res) => {
  try {
    const users = await getAllUsers();
    logger.info("Fetched users", { count: users.length });
    res.json(users);
  } catch (err) {
    logger.error("Error fetching users", { error: err.message });
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

module.exports = { getUsers };
