import express from "express";
import { pool } from "../config/db.js";

const router = express.Router();

router.get("/summary", async (req, res) => {
  try {
    const teamSize = await pool.query("SELECT COUNT(*) FROM employees");
    const totalLeaves = await pool.query("SELECT COUNT(*) FROM leaves");
    const pendingLeaves = await pool.query(
      "SELECT COUNT(*) FROM leaves WHERE status = 'Pending'"
    );
    const approvedLeaves = await pool.query(
      "SELECT COUNT(*) FROM leaves WHERE status = 'Approved'"
    );
    const rejectedLeaves = await pool.query(
      "SELECT COUNT(*) FROM leaves WHERE status = 'Rejected'"
    );

    res.json({
      teamSize: teamSize.rows[0].count,
      totalLeaves: totalLeaves.rows[0].count,
      pendingLeaves: pendingLeaves.rows[0].count,
      approvedLeaves: approvedLeaves.rows[0].count,
      rejectedLeaves: rejectedLeaves.rows[0].count,
    });
  } catch (error) {
    res.status(500).json({ message: "Dashboard data error" });
  }
});

router.get("/team-members", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT name, role FROM employees"
    );
    res.json(result.rows); // MUST be array
  } catch (err) {
    console.error(err);
    res.status(500).json([]);
  }
});


export default router;
