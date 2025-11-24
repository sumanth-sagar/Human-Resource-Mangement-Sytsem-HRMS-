const express = require("express");
const router = express.Router();
const {
  createTeam,
  getTeams,
  getTeam,
  addMember,
  removeMember
} = require("../controllers/teamController");
const { protect } = require("../middlewares/authMiddleware");

router.use(protect);

router.post("/", createTeam);
router.get("/", getTeams);
router.get("/:id", getTeam);

// body: { teamId, employeeId }
router.post("/members", addMember);
router.delete("/members", removeMember);

module.exports = router;
