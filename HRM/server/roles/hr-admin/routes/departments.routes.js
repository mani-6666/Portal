const router = require("express").Router();
const pool = require("../utils/db");

// helper: camelCase → snake_case
function toSnakeCase(str) {
  return str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
}

// =============================
// GET ALL DEPARTMENTS
// =============================
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        d.id,
        d.name,
        d.code,
        d.location,
        d.budget,
        d.manager_name AS "managerName",
        d.created_at AS "createdAt",
        d.updated_at AS "updatedAt",
        COUNT(e.id)::int AS "totalEmployees"
      FROM departments d
      LEFT JOIN employees e
        ON e.department_id = d.id
      GROUP BY
        d.id,
        d.name,
        d.code,
        d.location,
        d.budget,
        d.manager_name,
        d.created_at,
        d.updated_at
      ORDER BY d.id ASC;
    `);

    res.json(result.rows);
  } catch (err) {
    console.error("GET departments error:", err);
    res.status(500).json({ error: err.message });
  }
});

// =============================
// GET ONE DEPARTMENT BY ID
// =============================
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = await pool.query(
      `
      SELECT 
        id,
        name,
        code,
        location,
        budget,
        manager_name AS "managerName",
        created_at AS "createdAt",
        updated_at AS "updatedAt"
      FROM departments
      WHERE id = $1
      `,
      [id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: "Department not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =============================
// CREATE NEW DEPARTMENT
// =============================
router.post("/", async (req, res) => {
  try {
    const { name, code, location, budget, managerName } = req.body;

    const result = await pool.query(
      `
      INSERT INTO departments
      (name, code, location, budget, manager_name, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
      RETURNING 
        id,
        name,
        code,
        location,
        budget,
        manager_name AS "managerName",
        created_at AS "createdAt",
        updated_at AS "updatedAt"
      `,
      [name, code, location, budget, managerName]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("CREATE department error:", err);
    res.status(500).json({ error: err.message });
  }
});

// =============================
// UPDATE DEPARTMENT
// =============================
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Object.keys(req.body).length) {
      return res.status(400).json({ message: "No fields to update" });
    }

    const fields = [];
    const values = [];
    let i = 1;

    for (let key in req.body) {
      const column = toSnakeCase(key); 
      fields.push(`${column} = $${i}`);
      values.push(req.body[key]);
      i++;
    }

    values.push(id);

    const query = `
      UPDATE departments
      SET ${fields.join(", ")},
          updated_at = NOW()
      WHERE id = $${i}
      RETURNING 
        id,
        name,
        code,
        location,
        budget,
        manager_name AS "managerName",
        created_at AS "createdAt",
        updated_at AS "updatedAt"
    `;

    const result = await pool.query(query, values);

    if (!result.rows.length) {
      return res.status(404).json({ message: "Department not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("UPDATE department error:", err);
    res.status(500).json({ error: err.message });
  }
});

// =============================
// DELETE DEPARTMENT
// =============================
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = await pool.query(
      "DELETE FROM departments WHERE id = $1 RETURNING *",
      [id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: "Department not found" });
    }

    res.json({ message: "Department deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
