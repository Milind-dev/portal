const mongoose = require("mongoose");

const organizationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    address: { type: String },
    industry: { type: String },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Organization" }, // optional link
  },
  { timestamps: true }
);

module.exports = mongoose.model("Organization", organizationSchema);
