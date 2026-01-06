const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// ------------------ ASYNC HANDLER ------------------
const asyncHandler = fn => (req, res) =>
  Promise.resolve(fn(req, res)).catch(err =>
    res.status(500).json({ success: false, error: err.message })
  );

// ------------------ GENERATE REPORT ID ------------------
const generateReportId = async () => {
  const { rows } = await pool.query(
    "SELECT nextval('work_report_id_seq') AS seq"
  );

  return `REP${String(rows[0].seq).padStart(3, '0')}`;
};

// ------------------ GET ALL REPORTS ------------------
const getAllWorkReports = asyncHandler(async (req, res) => {
  const { employeeId, startDate, endDate } = req.query;

  let query = 'SELECT * FROM work_reports';
  let values = [];
  let conditions = [];

  if (employeeId) {
    conditions.push(`employee_id = $${values.length + 1}`);
    values.push(employeeId);
  }

  if (startDate && endDate) {
    conditions.push(
      `work_date BETWEEN $${values.length + 1} AND $${values.length + 2}`
    );
    values.push(startDate, endDate);
  }

  if (conditions.length) {
    query += ' WHERE ' + conditions.join(' AND ');
  }

  query += ' ORDER BY created_at DESC';

  const { rows } = await pool.query(query, values);
  res.json({ success: true, data: rows });
});

// ------------------ GET REPORT BY report_id ONLY ------------------
const getWorkReportById = asyncHandler(async (req, res) => {
  const { rows } = await pool.query(
    `
    SELECT * FROM work_reports
    WHERE report_id = $1
    `,
    [req.params.id]
  );

  if (!rows.length)
    return res.status(404).json({ success: false, error: 'Work report not found' });

  res.json({ success: true, data: rows[0] });
});

// ------------------ CREATE / SUBMIT WORK REPORT ------------------
const submitWorkReport = asyncHandler(async (req, res) => {
  const {
    employeeId,
    employeeName,
    date,
    hoursWorked,
    tasksCompleted,
    workDescription
  } = req.body;

  if (
    !employeeId ||
    !employeeName ||
    !date ||
    hoursWorked === undefined ||
    tasksCompleted === undefined
  ) {
    return res.status(400).json({
      success: false,
      error: 'Required fields missing'
    });
  }

  const reportId = await generateReportId();

  const { rows } = await pool.query(
    `
    INSERT INTO work_reports
    (report_id, employee_id, employee_name, work_date,
     hours_worked, tasks_completed, work_description, status)
    VALUES
    ($1,$2,$3,$4,$5,$6,$7,'Submitted')
    RETURNING *
    `,
    [
      reportId,
      employeeId,
      employeeName,
      date,
      Number(hoursWorked),
      Number(tasksCompleted),
      workDescription || ''
    ]
  );

  res.status(201).json({ success: true, data: rows[0] });
});

// ------------------ UPDATE WORK REPORT (report_id ONLY) ------------------
const updateWorkReport = asyncHandler(async (req, res) => {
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
    UPDATE work_reports
    SET ${setQuery}, updated_at = CURRENT_TIMESTAMP
    WHERE report_id = $${fields.length + 1}
    RETURNING *
    `,
    [...values, req.params.id]
  );

  if (!rows.length)
    return res.status(404).json({ success: false, error: 'Work report not found' });

  res.json({ success: true, data: rows[0] });
});

// ------------------ DELETE WORK REPORT (report_id ONLY) ------------------
const deleteWorkReport = asyncHandler(async (req, res) => {
  const result = await pool.query(
    `
    DELETE FROM work_reports
    WHERE report_id = $1
    `,
    [req.params.id]
  );

  if (!result.rowCount)
    return res.status(404).json({ success: false, error: 'Work report not found' });

  res.json({ success: true, message: 'Work report deleted successfully' });
});

// ------------------ APPROVE REPORT (report_id ONLY) ------------------
const approveWorkReport = asyncHandler(async (req, res) => {
  const { rows } = await pool.query(
    `
    UPDATE work_reports
    SET status='Approved', updated_at=CURRENT_TIMESTAMP
    WHERE report_id = $1
    RETURNING *
    `,
    [req.params.id]
  );

  if (!rows.length)
    return res.status(404).json({ success: false, error: 'Work report not found' });

  res.json({ success: true, data: rows[0] });
});

// ------------------ REJECT REPORT (report_id ONLY) ------------------
const rejectWorkReport = asyncHandler(async (req, res) => {
  const { rows } = await pool.query(
    `
    UPDATE work_reports
    SET status='Rejected', updated_at=CURRENT_TIMESTAMP
    WHERE report_id = $1
    RETURNING *
    `,
    [req.params.id]
  );

  if (!rows.length)
    return res.status(404).json({ success: false, error: 'Work report not found' });

  res.json({ success: true, data: rows[0] });
});

// ------------------ ROUTES ------------------

router.post('/create', submitWorkReport);
router.get('/fetch', getAllWorkReports);
router.get('/:id', getWorkReportById);
router.put('/:id', updateWorkReport);
router.delete('/:id', deleteWorkReport);
router.patch('/:id/approve', approveWorkReport);
router.patch('/:id/reject', rejectWorkReport);

module.exports = router;
