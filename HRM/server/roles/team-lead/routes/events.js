const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// ------------------ ASYNC HANDLER ------------------
const asyncHandler = fn => async (req, res) => {
  try {
    await fn(req, res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ------------------ CREATE EVENT ------------------
const createEvent = asyncHandler(async (req, res) => {
    const {
      title,
      startDate,
      endDate,
      startTime,
      endTime,
      location,
      description,
      attendees = [],
      createdBy
    } = req.body;
  
    const client = await pool.connect();
  
    try {
      await client.query('BEGIN');
  
      // ✅ Generate EVT001, EVT002...
      const { rows } = await client.query(
        "SELECT nextval('event_seq') AS seq"
      );
      const eventId = `EVT${String(rows[0].seq).padStart(3, '0')}`;
  
      await client.query(
        `INSERT INTO events
        (event_id, title, start_date, end_date, start_time, end_time, location, description, created_by)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [eventId, title, startDate, endDate, startTime, endTime, location, description, createdBy]
      );
  
      for (const empId of attendees) {
        await client.query(
          `INSERT INTO event_attendees (event_id, employee_id)
           VALUES ($1,$2)`,
          [eventId, empId]
        );
      }
  
      await client.query('COMMIT');
  
      res.status(201).json({
        success: true,
        message: 'Event created successfully',
        eventId
      });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  });
  

// ------------------ FETCH ALL EVENTS ------------------
const getAllEvents = asyncHandler(async (req, res) => {
  const { rows } = await pool.query(`
    SELECT event_id, title, start_date, start_time, end_time
    FROM events
    WHERE start_date >= CURRENT_DATE
    ORDER BY start_date, start_time
  `);

  res.json({ success: true, data: rows });
});

// ------------------ GET EVENT BY ID ------------------
const getEventById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const eventQuery = `
    SELECT *
    FROM events
    WHERE event_id = $1
  `;

  const attendeesQuery = `
    SELECT e.employee_id, e.name
    FROM event_attendees ea
    JOIN employees e ON e.employee_id = ea.employee_id
    WHERE ea.event_id = $1
  `;

  const [eventResult, attendeesResult] = await Promise.all([
    pool.query(eventQuery, [id]),
    pool.query(attendeesQuery, [id])
  ]);

  if (eventResult.rowCount === 0) {
    return res.status(404).json({
      success: false,
      message: 'Event not found'
    });
  }

  res.json({
    success: true,
    data: {
      ...eventResult.rows[0],
      attendees: attendeesResult.rows
    }
  });
});

// ------------------ UPDATE EVENT ------------------
const updateEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const {
    title,
    startDate,
    endDate,
    startTime,
    endTime,
    location,
    description
  } = req.body;

  const result = await pool.query(
    `UPDATE events SET
      title = $1,
      start_date = $2,
      end_date = $3,
      start_time = $4,
      end_time = $5,
      location = $6,
      description = $7
     WHERE event_id = $8`,
    [title, startDate, endDate, startTime, endTime, location, description, id]
  );

  if (result.rowCount === 0) {
    return res.status(404).json({
      success: false,
      message: 'Event not found or no changes applied'
    });
  }

  res.json({
    success: true,
    message: 'Event updated successfully'
  });
});

// ------------------ DELETE EVENT ------------------
const deleteEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const result = await pool.query(
    `DELETE FROM events WHERE event_id = $1`,
    [id]
  );

  if (result.rowCount === 0) {
    return res.status(404).json({
      success: false,
      message: 'Event not found'
    });
  }

  res.json({
    success: true,
    message: 'Event deleted successfully'
  });
});

// ------------------ ROUTES ------------------
router.post('/create', createEvent);
router.get('/fetch', getAllEvents);
router.get('/:id', getEventById);
router.put('/:id', updateEvent);
router.delete('/:id', deleteEvent);

module.exports = router;
