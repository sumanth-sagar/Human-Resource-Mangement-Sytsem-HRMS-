const jwt = require("jsonwebtoken");
const Organisation = require("../models/organisation");
const User = require("../models/user");

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, organisation: user.organisation, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
};

exports.registerOrganisation = async (req, res, next) => {
  try {
    const { organisationName, name, email, password } = req.body;
    if (!organisationName || !name || !email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // create organisation
    const org = await Organisation.create({ name: organisationName });

    // create admin user
    const user = await User.create({
      name,
      email,
      password,
      organisation: org._id,
      role: "admin"
    });

    const token = generateToken(user);

    res.status(201).json({
      user: { id: user._id, name: user.name, email: user.email, organisation: org._id },
      token
    });
  } catch (err) {
    // duplicate email handling
    if (err.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Missing email or password" });

    const user = await User.findOne({ email }).select("+password");
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = generateToken(user);
    res.json({
      user: { id: user._id, name: user.name, email: user.email, organisation: user.organisation, role: user.role },
      token
    });
  } catch (err) {
    next(err);
  }
};