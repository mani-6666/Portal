const router = require("express").Router();
const pool = require("../utils/db");

router.get('/summary', async (req, res) => {
  try {
    const { month, year } = req.query;

    const selectedMonth = Number(month) || 1;
    const selectedYear = Number(year) || 2025;

    // 1️ Total employees
    const totalEmployeesQuery = await pool.query(`
      SELECT COUNT(*) AS total FROM employees;
    `);
    const totalEmployees = Number(totalEmployeesQuery.rows[0].total);

    // 2️ Active employees
    const activeEmployeesQuery = await pool.query(`
      SELECT COUNT(*) AS total FROM employees WHERE status = 'Active';
    `);
    const activeEmployees = Number(activeEmployeesQuery.rows[0].total);
    const inactiveEmployees = totalEmployees - activeEmployees;

    // 3️ Employees per department
    const employeesPerDeptQuery = await pool.query(`
      SELECT d.id AS departmentId,
             d.name AS departmentName,
             COUNT(e.id) AS totalEmployees
      FROM departments d
      LEFT JOIN employees e ON e.department_id = d.id
      GROUP BY d.id, d.name
      ORDER BY d.id ASC;
    `);
    const employeesPerDept = employeesPerDeptQuery.rows;

    // 4️ Payroll summary
    const payrollQuery = await pool.query(
      `
      SELECT net_Salary
      FROM payroll
      WHERE year = $1 AND month = $2;
      `,
      [selectedYear, selectedMonth]
    );

    const totalPayrollCost = payrollQuery.rows.reduce((sum, row) => {
      return sum + (row.net_pay || 0);
    }, 0);

    // Final JSON output
    res.json({
      totalEmployees,
      activeEmployees,
      inactiveEmployees,
      employeesPerDept,
      totalPayrollCostForExampleMonth: totalPayrollCost
    });

  } catch (error) {
    console.error("Dashboard Summary Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
