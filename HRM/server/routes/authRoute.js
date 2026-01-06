const express = require("express");
const { register, login, forgotPassword, resetPassword } = require("../authentication/authController");
const { verifyToken, authorizeRoles } = require("../authentication/authToken");
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

router.get("/admin", verifyToken, authorizeRoles("admin"), (req, res) => {
  res.json({ message: "Welcome Admin" });
});

router.get("/manager", verifyToken, authorizeRoles("admin", "manager"), (req, res) => {
  res.json({ message: "Welcome Manager" });
});

router.get("/teamLead", verifyToken, authorizeRoles("admin", "manager", "teamLead"), (req, res) => {
  res.json({ message: "Welcome Team Lead" });
});

router.get("/employee", verifyToken, authorizeRoles("admin", "manager", "teamLead", "employee"), (req, res) => {
    res.json({ message: "Welcome Employee" });
  });

module.exports = router;
