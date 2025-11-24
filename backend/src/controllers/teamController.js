const Team = require("../models/team");
const EmployeeTeam = require("../models/employeeTeam");
const Employee = require("../models/employee");

exports.createTeam = async (req, res, next) => {
  try {
    const orgId = req.user.organisation;
    const { name } = req.body;
    const team = await Team.create({ name, organisation: orgId });
    res.status(201).json(team);
  } catch (err) {
    next(err);
  }
};

exports.getTeams = async (req, res, next) => {
  try {
    const orgId = req.user.organisation;
    const teams = await Team.find({ organisation: orgId });
    res.json(teams);
  } catch (err) {
    next(err);
  }
};

exports.getTeam = async (req, res, next) => {
  try {
    const orgId = req.user.organisation;
    const team = await Team.findOne({ _id: req.params.id, organisation: orgId });
    if (!team) return res.status(404).json({ message: "Team not found" });
    // members
    const members = await EmployeeTeam.find({ team: team._id }).populate("employee");
    res.json({ team, members: members.map(m => m.employee) });
  } catch (err) {
    next(err);
  }
};

exports.addMember = async (req, res, next) => {
  try {
    const orgId = req.user.organisation;
    const { teamId, employeeId } = req.body;

    // validate team belongs to org
    const team = await Team.findOne({ _id: teamId, organisation: orgId });
    if (!team) return res.status(404).json({ message: "Team not found" });

    const employee = await Employee.findOne({ _id: employeeId, organisation: orgId });
    if (!employee) return res.status(404).json({ message: "Employee not found" });

    const entry = await EmployeeTeam.create({ team: team._id, employee: employee._id });
    res.status(201).json(entry);
  } catch (err) {
    // unique index duplicate
    if (err.code === 11000) return res.status(400).json({ message: "Employee already in team" });
    next(err);
  }
};

exports.removeMember = async (req, res, next) => {
  try {
    const orgId = req.user.organisation;
    const { teamId, employeeId } = req.body;

    const team = await Team.findOne({ _id: teamId, organisation: orgId });
    if (!team) return res.status(404).json({ message: "Team not found" });

    await EmployeeTeam.findOneAndDelete({ team: team._id, employee: employeeId });
    res.json({ message: "Member removed" });
  } catch (err) {
    next(err);
  }
};