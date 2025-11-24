const mongoose = require("mongoose");

const organisationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    address: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Organisation", organisationSchema);