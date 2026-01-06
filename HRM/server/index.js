const express = require("express");
const dotenv = require("dotenv");
const { pool } = require("./db"); // PG config
const Routes = require("./routes/authRoute");

dotenv.config();

const app = express();

// ------------------ MIDDLEWARE ------------------
app.use(express.json());

// ------------------ DB CHECK ------------------
const dbConnect = async () => {
  try {
    const client = await pool.connect();
    console.log("PostgreSQL connected successfully");
    client.release();
  } catch (error) {
    console.error("PostgreSQL connection failed:", error.message);
    process.exit(1);
  }
};

dbConnect();

// ------------------ ROUTES ------------------
app.use("/api/auth", Routes);
app.use("/api/users", Routes);
app.use("/api/forgot_password", Routes);

// ------------------ START SERVER ------------------
const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
});
