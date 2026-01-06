const router = require("express").Router();
const pool = require("../utils/db");

// helper
function convertToSnake(str) {
  return str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
}

// =============================
// GET ALL EMPLOYEES (UPDATED)
// =============================
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        e.id,
        e.employeecode AS "employeeCode",
        e.first_name AS "firstName",
        e.last_name AS "lastName",
        e.email,
        e.phone,

        
        d.name AS "department",

        e.position,
        e.employment_type AS "employmentType",
        e.date_of_joining AS "dateOfJoining",
        e.basic_salary AS "basicSalary",
        e.status,
        e.reports_to AS "reportsTo",
        e.created_at AS "createdAt",
        e.updated_at AS "updatedAt"
      FROM employees e
      LEFT JOIN departments d
        ON d.id = e.department_id
      ORDER BY e.id ASC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =============================
// GET EMPLOYEE BY ID (UPDATED)
// =============================
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = await pool.query(
      `
      SELECT 
        e.id,
        e.employeecode AS "employeeCode",
        e.first_name AS "firstName",
        e.last_name AS "lastName",
        e.email,
        e.phone,

      
        d.name AS "department",

        e.position,
        e.employment_type AS "employmentType",
        e.date_of_joining AS "dateOfJoining",
        e.basic_salary AS "basicSalary",
        e.status,
        e.reports_to AS "reportsTo",
        e.created_at AS "createdAt",
        e.updated_at AS "updatedAt"
      FROM employees e
      LEFT JOIN departments d
        ON d.id = e.department_id
      WHERE e.id = $1
      `,
      [id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =============================
// CREATE EMPLOYEE (NO CHANGE)
// =============================
router.post("/", async (req, res) => {
  try {
    const {
      employeeCode,
      firstName,
      lastName,
      email,
      phone,
      departmentId,
      position,
      employmentType,
      dateOfJoining,
      basicSalary,
      status,
      reportsTo
    } = req.body;

    // ✅ departmentId validation
    const dept = await pool.query(
      "SELECT id FROM departments WHERE id = $1",
      [departmentId]
    );
    if (!dept.rows.length) {
      return res.status(400).json({
        message: "Invalid departmentId. Department does not exist"
      });
    }

    // ✅ reportsTo validation
    if (reportsTo) {
      const mgr = await pool.query(
        "SELECT id FROM employees WHERE id = $1",
        [reportsTo]
      );
      if (!mgr.rows.length) {
        return res.status(400).json({
          message: "Invalid reportsTo. Employee does not exist"
        });
      }
    }

    const result = await pool.query(
      `
      INSERT INTO employees
      (employeecode, first_name, last_name, email, phone, department_id,
       position, employment_type, date_of_joining, basic_salary,
       status, reports_to, created_at, updated_at)
      VALUES
      ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12, NOW(), NOW())
      RETURNING *
      `,
      [
        employeeCode,
        firstName,
        lastName,
        email,
        phone,
        departmentId,
        position,
        employmentType,
        dateOfJoining,
        basicSalary,
        status,
        reportsTo || null
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =============================
// UPDATE EMPLOYEE (NO CHANGE)
// =============================
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Object.keys(req.body).length) {
      return res.status(400).json({ message: "No fields to update" });
    }

    if (req.body.departmentId) {
      const dept = await pool.query(
        "SELECT id FROM departments WHERE id = $1",
        [req.body.departmentId]
      );
      if (!dept.rows.length) {
        return res.status(400).json({
          message: "Invalid departmentId. Department does not exist"
        });
      }
    }

    if (req.body.reportsTo) {
      const mgr = await pool.query(
        "SELECT id FROM employees WHERE id = $1",
        [req.body.reportsTo]
      );
      if (!mgr.rows.length) {
        return res.status(400).json({
          message: "Invalid reportsTo. Employee does not exist"
        });
      }
    }

    const fields = [];
    const values = [];
    let count = 1;

    for (let key in req.body) {
      const column = key === "employeeCode"
        ? "employeecode"
        : convertToSnake(key);

      fields.push(`${column} = $${count}`);
      values.push(req.body[key]);
      count++;
    }

    values.push(id);

    const query = `
      UPDATE employees
      SET ${fields.join(", ")},
          updated_at = NOW()
      WHERE id = $${count}
      RETURNING *
    `;

    const result = await pool.query(query, values);

    if (!result.rows.length) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =============================
// DELETE EMPLOYEE
// =============================
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = await pool.query(
      "DELETE FROM employees WHERE id = $1 RETURNING *",
      [id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
