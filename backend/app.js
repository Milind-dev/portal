// const userRoutes = require("./routes/userroutes");
const express = require("express");
const superAdminRoutes = require("./routes/superAdminRoutes");
const cors = require("cors");

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// app.use("/api/users", userRoutes);
app.use("/api/superadmin", superAdminRoutes);

module.exports = app;
