// routes/teamOverview.routes.js
const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// ------------------ ASYNC HANDLER ------------------
const asyncHandler = fn => (req, res) =>
  Promise.resolve(fn(req, res)).catch(err =>
    res.status(500).json({ success: false, error: err.message })
  );

// ------------------ TEAM OVERVIEW ------------------
router.get('/team-overview', asyncHandler(async (req, res) => {

  const query = `
    SELECT
      e.employee_id,
      e.full_name,
      e.designation,
      e.email,
      e.phone,
      e.department,
      e.status AS employee_status,

      -- Attendance Today
      COALESCE(a.status, 'Absent') AS attendance_today,

      -- Active Tasks Count
      COUNT(t.id) FILTER (
        WHERE t.status IN ('To Do', 'In Progress')
      ) AS active_tasks

    FROM employees e

    LEFT JOIN attendance a
      ON a.employee_id = e.employee_id
      AND a.attendance_date = CURRENT_DATE

    LEFT JOIN tasks t
      ON t.assign_to_id = e.employee_id

    GROUP BY
      e.employee_id,
      e.full_name,
      e.designation,
      e.email,
      e.phone,
      e.department,
      e.status,
      a.status

    ORDER BY e.full_name;
  `;

  const { rows } = await pool.query(query);

  res.json({
    success: true,
    data: rows
  });
}));

module.exports = router;
