const Employee = require("../models/employee");
const EmployeeTeam = require("../models/employeeTeam");

// Create employee (org-scoped)
exports.createEmployee = async (req, res, next) => {
  try {
    const orgId = req.user.organisation;
    const { name, email, phone, designation } = req.body;
    const emp = await Employee.create({ name, email, phone, designation, organisation: orgId });
    res.status(201).json(emp);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: "Employee email already exists" });
    next(err);
  }
};

exports.getEmployees = async (req, res, next) => {
  try {
    const orgId = req.user.organisation;
    const employees = await Employee.find({ organisation: orgId });
    res.json(employees);
  } catch (err) {
    next(err);
  }
};

exports.getEmployee = async (req, res, next) => {
  try {
    const orgId = req.user.organisation;
    const emp = await Employee.findOne({ _id: req.params.id, organisation: orgId });
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    res.json(emp);
  } catch (err) {
    next(err);
  }
};

exports.updateEmployee = async (req, res, next) => {
  try {
    const orgId = req.user.organisation;
    const emp = await Employee.findOneAndUpdate(
      { _id: req.params.id, organisation: orgId },
      req.body,
      { new: true }
    );
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    res.json(emp);
  } catch (err) {
    next(err);
  }
};

exports.deleteEmployee = async (req, res, next) => {
  try {
    const orgId = req.user.organisation;
    const emp = await Employee.findOneAndDelete({ _id: req.params.id, organisation: orgId });
    if (!emp) return res.status(404).json({ message: "Employee not found" });

    // remove any employeeTeam entries
    await EmployeeTeam.deleteMany({ employee: emp._id });

    res.json({ message: "Employee removed" });
  } catch (err) {
    next(err);
  }
};