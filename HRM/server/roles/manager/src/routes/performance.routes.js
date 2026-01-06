import express from "express";
import { pool } from "../config/db.js";

const router = express.Router();

/* =========================================================
   PERFORMANCE SUMMARY (Top Cards)
   ========================================================= */
router.get("/performance/summary", async (req, res) => {
  try {
    const avgResult = await pool.query(
      `SELECT ROUND(AVG(rating), 1) AS avg_score FROM performance_reviews`
    );

    const topPerformerResult = await pool.query(`
      SELECT e.name
      FROM performance_reviews pr
      JOIN employees e ON e.id = pr.employee_id
      GROUP BY e.name
      ORDER BY AVG(pr.rating) DESC
      LIMIT 1
    `);

    res.json({
      success: true,
      data: {
        averageScore: avgResult.rows[0]?.avg_score || 0,
        change: 4, // static (frontend only shows value)
        topPerformer: topPerformerResult.rows[0]?.name || "",
        totalProjects: 45 // static for now
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

/* =========================================================
   PERFORMANCE TREND (Line Chart)
   ========================================================= */
router.get("/performance/trend", async (req, res) => {
  try {
    const { year } = req.query;

    const result = await pool.query(
      `
      SELECT month, ROUND(AVG(rating)) AS value
      FROM performance_reviews
      WHERE year = $1
      GROUP BY month
      ORDER BY month
      `,
      [year]
    );

    res.json({
      success: true,
      data: result.rows.map(r => ({
        month: r.month,
        value: r.value
      }))
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

/* =========================================================
   QUARTERLY PERFORMANCE (Bar Chart)
   ========================================================= */
router.get("/performance/quarterly", async (req, res) => {
  try {
    const { year } = req.query;

    const result = await pool.query(
      `
      SELECT
        CASE
          WHEN month BETWEEN 1 AND 3 THEN 'Q1'
          WHEN month BETWEEN 4 AND 6 THEN 'Q2'
          WHEN month BETWEEN 7 AND 9 THEN 'Q3'
          WHEN month BETWEEN 10 AND 12 THEN 'Q4'
        END AS quarter,
        ROUND(AVG(rating)) AS score
      FROM performance_reviews
      WHERE year = $1
      GROUP BY quarter
      `,
      [year]
    );

    const data = { Q1: 0, Q2: 0, Q3: 0, Q4: 0 };
    result.rows.forEach(r => {
      data[r.quarter] = r.score;
    });

    res.json({
      success: true,
      data
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

/* =========================================================
   EMPLOYEE PERFORMANCE TABLE
   ========================================================= */
router.get("/performance/employees", async (req, res) => {
  try {
    const { year } = req.query;

    const result = await pool.query(
      `
      SELECT
        e.name,
        ROUND(AVG(CASE WHEN pr.month BETWEEN 1 AND 3 THEN pr.rating END)) AS q1,
        ROUND(AVG(CASE WHEN pr.month BETWEEN 4 AND 6 THEN pr.rating END)) AS q2,
        ROUND(AVG(CASE WHEN pr.month BETWEEN 7 AND 9 THEN pr.rating END)) AS q3,
        ROUND(AVG(CASE WHEN pr.month BETWEEN 10 AND 12 THEN pr.rating END)) AS q4,
        ROUND(AVG(pr.rating), 2) AS avg
      FROM employees e
      JOIN performance_reviews pr ON e.id = pr.employee_id
      WHERE pr.year = $1
      GROUP BY e.name
      `,
      [year]
    );

    const formatted = result.rows.map(emp => ({
      name: emp.name,
      q1: `${emp.q1 || 0}%`,
      q2: `${emp.q2 || 0}%`,
      q3: `${emp.q3 || 0}%`,
      q4: `${emp.q4 || 0}%`,
      avg: `${emp.avg || 0}%`,
      projects: Math.floor(Math.random() * 10) + 5,
      tasks: Math.floor(Math.random() * 150) + 50,
      status: emp.avg >= 90 ? "Excellent" : "Good"
    }));

    res.json({
      success: true,
      data: formatted
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

/* =========================================================
   UNIVERSAL PERFORMANCE SEARCH API
   ========================================================= */
router.get("/performance/search", async (req, res) => {
  try {
    const { employeeId, name, year, month } = req.query;

    let conditions = [];
    let values = [];
    let index = 1;

    // Filter by employeeId
    if (employeeId) {
      conditions.push(`e.id = $${index++}`);
      values.push(employeeId);
    }

    // Filter by employee name
    if (name) {
      conditions.push(`LOWER(e.name) LIKE $${index++}`);
      values.push(`%${name.toLowerCase()}%`);
    }

    // Filter by year
    if (year) {
      conditions.push(`pr.year = $${index++}`);
      values.push(year);
    }

    // Filter by month
    if (month) {
      conditions.push(`pr.month = $${index++}`);
      values.push(month);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const query = `
      SELECT
        e.id AS "employeeId",
        e.name,
        pr.rating,
        pr.comment,
        pr.month,
        pr.year
      FROM performance_reviews pr
      JOIN employees e ON e.id = pr.employee_id
      ${whereClause}
      ORDER BY pr.year DESC, pr.month DESC
    `;

    const result = await pool.query(query, values);

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
  } catch (error) {
    console.error("Performance search error: - performance.routes.js:215", error);
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
});


export default router;

//  /performance/summary
// /performance/trend?year=2024
// /performance/quarterly?year=2024
//  /performance/employees?year=2024