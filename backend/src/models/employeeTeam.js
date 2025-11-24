const mongoose = require("mongoose");

const employeeTeamSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true,
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("EmployeeTeam", employeeTeamSchema);