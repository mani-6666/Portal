const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { pool } = require("../db");
const sgMail = require("@sendgrid/mail");

sgMail.setApiKey(process.env.SENDGRID_API_KEY);
const SENDGRID_FROM = process.env.SENDGRID_FROM_EMAIL;

/* ------------------ UTILS ------------------ */
const hashData = async (data) => bcrypt.hash(data, 10);
const verifyHashedData = async (plain, hash) => bcrypt.compare(plain, hash);
const generateOTP = () => Math.floor(100000 + Math.random() * 900000);

/* ------------------ SEND EMAIL ------------------ */
const sendEmail = async ({ to, subject, html }) => {
  await sgMail.send({ to, from: SENDGRID_FROM, subject, html });
};

/* ------------------ SEND OTP ------------------ */
const sendOTP = async ({ email, subject, message }) => {
  const otp = generateOTP();
  const hashedOTP = await hashData(String(otp));

  await pool.query("DELETE FROM otps WHERE email=$1", [email]);

  await pool.query(
    `INSERT INTO otps (email, otp, created_at, expires_at)
     VALUES ($1,$2,NOW(),NOW() + INTERVAL '1 hour')`,
    [email, hashedOTP]
  );

  await sendEmail({
    to: email,
    subject,
    html: `<p>${message}</p><h2>${otp}</h2>`
  });
};

/* ------------------ VERIFY OTP ------------------ */
const verifyOTP = async ({ email, otp }) => {
  const { rows } = await pool.query(
    "SELECT * FROM otps WHERE email=$1",
    [email]
  );

  if (!rows.length) throw new Error("Invalid OTP");

  const record = rows[0];

  if (new Date(record.expires_at) < new Date()) {
    await pool.query("DELETE FROM otps WHERE email=$1", [email]);
    throw new Error("OTP expired");
  }

  const valid = await verifyHashedData(otp, record.otp);
  if (!valid) throw new Error("Invalid OTP");

  await pool.query("DELETE FROM otps WHERE email=$1", [email]);
  return true;
};

/* ------------------ REGISTER ------------------ */
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const hashedPassword = await hashData(password);

    await pool.query(
      `INSERT INTO users (name,email,password,role)
       VALUES ($1,$2,$3,$4)`,
      [name, email, hashedPassword, role]
    );

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/* ------------------ LOGIN ------------------ */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const { rows } = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (!rows.length) return res.status(404).json({ message: "User not found" });

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ------------------ FORGOT PASSWORD ------------------ */
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await pool.query(
      "SELECT id FROM users WHERE email=$1",
      [email]
    );

    if (!user.rows.length) throw new Error("User not found");

    await sendOTP({
      email,
      subject: "Password Reset OTP",
      message: "Use this OTP to reset your password"
    });

    res.json({ message: "OTP sent to email" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/* ------------------ RESET PASSWORD ------------------ */
const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    await verifyOTP({ email, otp });

    const hashedPassword = await hashData(newPassword);

    await pool.query(
      "UPDATE users SET password=$1 WHERE email=$2",
      [hashedPassword, email]
    );

    res.json({ message: "Password reset successful" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = {
  register,
  login,
  forgotPassword,
  resetPassword,
};
