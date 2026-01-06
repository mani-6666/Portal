const router = require("express").Router();
const pool = require("../utils/db");

// Utility function
function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

// -----------------------------
// PAYROLL CALCULATION LOGIC
// -----------------------------
function calculatePayrollRecord(employee, year, month, options = {}) {
  const {
    hra,
    conveyance,
    specialAllowance,
    bonus,
    overtimeHours,
    overtimeRate,
    pf,
    professionalTax,
    tds
  } = options;

  const baseSalary = employee.basic_salary;

  const daysInMonth = getDaysInMonth(year, month);
  const monthStr = String(month).padStart(2, "0");
  const periodStart = `${year}-${monthStr}-01`;
  const periodEnd = `${year}-${monthStr}-${String(daysInMonth).padStart(2, "0")}`;

  const computedHra = hra ?? Math.round(baseSalary * 0.4);
  const computedConveyance = conveyance ?? 3000;
  const computedSpecialAllowance = specialAllowance ?? Math.round(baseSalary * 0.1);

  const extraBonus = bonus ?? 0;
  const otHours = overtimeHours ?? 0;
  const otRate = overtimeRate ?? 0;
  const overtimePay = otHours * otRate;

  const grossPay =
    baseSalary +
    computedHra +
    computedConveyance +
    computedSpecialAllowance +
    extraBonus +
    overtimePay;

  const computedPf = pf ?? Math.round(baseSalary * 0.12);
  const computedProfessionalTax = professionalTax ?? 200;
  const computedTds = tds ?? Math.round(grossPay * 0.1);

  const totalDeductions =
    computedPf + computedProfessionalTax + computedTds;

  const netPay = grossPay - totalDeductions;

  return {
    employeeId: employee.id,
    year,
    month,
    periodStart,
    periodEnd,
    baseSalary,
    allowances: {
      hra: computedHra,
      conveyance: computedConveyance,
      specialAllowance: computedSpecialAllowance
    },
    deductions: {
      pf: computedPf,
      tds: computedTds,
      professionalTax: computedProfessionalTax,
    },
    grossPay,
    totalDeductions,
    netPay,
    paymentDate: null,
    status: employee.status,
    paymentMode: "Bank Transfer",
    createdAt: new Date().toISOString()
  };
}

// =========================================
// GET ALL PAYROLL RECORDS
// =========================================
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM payroll ORDER BY id ASC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================
// GET PAYROLL BY MONTH + YEAR
// =========================================
router.get("/month/:year/:month", async (req, res) => {
  try {
    const year = Number(req.params.year);
    const month = Number(req.params.month);

    const result = await pool.query(
      `SELECT * FROM payroll WHERE year = $1 AND month = $2`,
      [year, month]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================
// GET PAYROLL BY EMPLOYEE ID
// =========================================
router.get("/employee/:employeeId", async (req, res) => {
  try {
    const employeeId = Number(req.params.employeeId);

    const result = await pool.query(
      `SELECT * FROM payroll WHERE employee_id = $1`,
      [employeeId]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================
// PREVIEW PAYROLL (NO SAVE)
// =========================================
router.post("/calculate", async (req, res) => {
  try {
    const {
      employeeId, year, month,
      hra, conveyance, specialAllowance,
      bonus, overtimeHours, overtimeRate,
      pf, professionalTax, tds
    } = req.body;

    if (!employeeId || !year || !month) {
      return res.status(400).json({ message: "employeeId, year, month are required" });
    }

    const result = await pool.query(
      `SELECT * FROM employees WHERE id = $1`,
      [employeeId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const employee = result.rows[0];

    const record = calculatePayrollRecord(
      employee,
      Number(year),
      Number(month),
      { hra, conveyance, specialAllowance, bonus, overtimeHours, overtimeRate, pf, professionalTax, tds }
    );

    res.json(record);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================
// GENERATE & SAVE PAYROLL
// =========================================
router.post("/generate", async (req, res) => {
  try {
    const {
      employeeId, year, month,
      hra, conveyance, specialAllowance,
      bonus, overtimeHours, overtimeRate,
      pf, professionalTax, tds
    } = req.body;

    if (!employeeId || !year || !month) {
      return res.status(400).json({ message: "employeeId, year, month are required" });
    }

    const empResult = await pool.query(
      `SELECT * FROM employees WHERE id = $1`,
      [employeeId]
    );

    if (empResult.rows.length === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const employee = empResult.rows[0];

    // Check for duplicate
    const duplicate = await pool.query(
      `SELECT * FROM payroll WHERE employee_id = $1 AND year = $2 AND month = $3`,
      [employeeId, year, month]
    );

    if (duplicate.rows.length > 0) {
      return res.status(409).json({
        message: "Payroll already generated for this employee and month",
        payroll: duplicate.rows[0]
      });
    }

    const record = calculatePayrollRecord(
      employee,
      Number(year),
      Number(month),
      { hra, conveyance, specialAllowance, bonus, overtimeHours, overtimeRate, pf, professionalTax, tds }
    );

    const insertResult = await pool.query(
      `
      INSERT INTO payroll 
      (employee_id, year, month, period_start, period_end, base_salary,
       hra, conveyance, special_allowance, pf, tds, professional_tax,
       gross_pay, total_deductions, net_pay, payment_date, status,
       payment_mode, created_at)
      VALUES 
      ($1,$2,$3,$4,$5,$6,
       $7,$8,$9,$10,$11,$12,
       $13,$14,$15,$16,$17,
       $18,$19)
      RETURNING *
      `,
      [
        record.employeeId,
        record.year,
        record.month,
        record.periodStart,
        record.periodEnd,
        record.baseSalary,
        record.allowances.hra,
        record.allowances.conveyance,
        record.allowances.specialAllowance,
        record.deductions.pf,
        record.deductions.tds,
        record.deductions.professionalTax,
        record.grossPay,
        record.totalDeductions,
        record.netPay,
        record.paymentDate,
        record.status,
        record.paymentMode,
        record.createdAt
      ]
    );

    res.status(201).json(insertResult.rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
