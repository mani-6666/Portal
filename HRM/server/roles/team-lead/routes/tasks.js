const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// ------------------ ASYNC HANDLER ------------------
const asyncHandler = fn => (req, res) =>
  Promise.resolve(fn(req, res)).catch(err =>
    res.status(500).json({ success: false, error: err.message })
  );


// ------------------ GENERATE TASK ID ------------------
const generateTaskId = async () => {
  const { rows } = await pool.query(
    "SELECT nextval('task_seq') AS seq"
  );

  return `TSK${String(rows[0].seq).padStart(3, '0')}`;
};

// ------------------ GET ALL TASKS ------------------
const getAllTasks = asyncHandler(async (req, res) => {
  const { rows } = await pool.query(
    'SELECT * FROM tasks ORDER BY created_at DESC'
  );
  res.json({ success: true, data: rows });
});

// ------------------ GET TASK BY task_id ONLY ------------------
const getTaskById = asyncHandler(async (req, res) => {
  const { rows } = await pool.query(
    `
    SELECT * FROM tasks
    WHERE task_id = $1
    `,
    [req.params.id]
  );

  if (!rows.length)
    return res.status(404).json({ success: false, error: 'Task not found' });

  res.json({ success: true, data: rows[0] });
});

// ------------------ CREATE TASK ------------------
const createTask = asyncHandler(async (req, res) => {
  const { title, description, assignTo, assignToId, priority, deadline } = req.body;

  if (!title || !assignTo || !deadline)
    return res.status(400).json({ success: false, error: 'Required fields missing' });

  const taskId = await generateTaskId();

  const { rows } = await pool.query(
    `
    INSERT INTO tasks
    (task_id, title, description, assign_to, assign_to_id,
     priority, status, deadline, progress)
    VALUES
    ($1,$2,$3,$4,$5,$6,'To Do',$7,0)
    RETURNING *
    `,
    [
      taskId,
      title,
      description || '',
      assignTo,
      assignToId || null,
      priority || 'Medium',
      deadline
    ]
  );

  res.status(201).json({ success: true, data: rows[0] });
});

// ------------------ UPDATE TASK (task_id ONLY) ------------------
const updateTask = asyncHandler(async (req, res) => {
  const fields = Object.keys(req.body);
  const values = Object.values(req.body);

  if (!fields.length)
    return res.status(400).json({ success: false, error: 'No data to update' });

  const setQuery = fields
    .map((f, i) =>
      `${f.replace(/[A-Z]/g, m => '_' + m.toLowerCase())} = $${i + 1}`
    )
    .join(', ');

  const { rows } = await pool.query(
    `
    UPDATE tasks
    SET ${setQuery}, updated_at = CURRENT_TIMESTAMP
    WHERE task_id = $${fields.length + 1}
    RETURNING *
    `,
    [...values, req.params.id]
  );

  if (!rows.length)
    return res.status(404).json({ success: false, error: 'Task not found' });

  res.json({ success: true, data: rows[0] });
});

// ------------------ DELETE TASK (task_id ONLY) ------------------
const deleteTask = asyncHandler(async (req, res) => {
  const result = await pool.query(
    `
    DELETE FROM tasks
    WHERE task_id = $1
    `,
    [req.params.id]
  );

  if (!result.rowCount)
    return res.status(404).json({ success: false, error: 'Task not found' });

  res.json({ success: true, message: 'Task deleted successfully' });
});

// ------------------ GET TASKS BY EMPLOYEE ------------------
const getTasksByEmployee = asyncHandler(async (req, res) => {
  const { rows } = await pool.query(
    `
    SELECT * FROM tasks
    WHERE assign_to_id = $1 OR assign_to = $1
    ORDER BY created_at DESC
    `,
    [req.params.employeeId]
  );

  res.json({ success: true, data: rows });
});

// ------------------ UPDATE STATUS (task_id ONLY) ------------------
const updateTaskStatus = asyncHandler(async (req, res) => {
  const allowed = ['To Do', 'In Progress', 'Done'];
  if (!allowed.includes(req.body.status))
    return res.status(400).json({ success: false, error: 'Invalid status' });

  const { rows } = await pool.query(
    `
    UPDATE tasks
    SET status = $1, updated_at = CURRENT_TIMESTAMP
    WHERE task_id = $2
    RETURNING *
    `,
    [req.body.status, req.params.id]
  );

  if (!rows.length)
    return res.status(404).json({ success: false, error: 'Task not found' });

  res.json({ success: true, data: rows[0] });
});

// ------------------ UPDATE PROGRESS (task_id ONLY) ------------------
const updateTaskProgress = asyncHandler(async (req, res) => {
  const p = Number(req.body.progress);
  if (p < 0 || p > 100)
    return res.status(400).json({ success: false, error: 'Progress 0-100 only' });

  const { rows } = await pool.query(
    `
    UPDATE tasks
    SET progress = $1, updated_at = CURRENT_TIMESTAMP
    WHERE task_id = $2
    RETURNING *
    `,
    [p, req.params.id]
  );

  if (!rows.length)
    return res.status(404).json({ success: false, error: 'Task not found' });

  res.json({ success: true, data: rows[0] });
});

// ------------------ ROUTES ------------------

router.post('/create', createTask);
router.get('/fetch', getAllTasks);
router.get('/:id', getTaskById);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.patch('/:id/status', updateTaskStatus);
router.patch('/:id/progress', updateTaskProgress);
router.get('/employee/:employeeId', getTasksByEmployee);

module.exports = router;
