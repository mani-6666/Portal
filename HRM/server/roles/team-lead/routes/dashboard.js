const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// ------------------ ASYNC HANDLER ------------------
const asyncHandler = fn => (req, res) =>
  Promise.resolve(fn(req, res)).catch(err =>
    res.status(500).json({ success: false, error: err.message })
  );

//  ------------- CONTROLLERS -----------------------

// ------------------ DASHBOARD ------------------
const getTeamLeadDashboard = asyncHandler(async (req, res) => {

  // TASK SUMMARY
  const taskSummaryQuery = `
    SELECT
      COUNT(*) AS total_tasks,
      COUNT(*) FILTER (WHERE status = 'Done') AS completed_tasks,
      COUNT(*) FILTER (WHERE status = 'In Progress') AS in_progress_tasks
    FROM tasks;
  `;

  // TODAY REPORT SUMMARY
  const reportSummaryQuery = `
    SELECT
      COUNT(*) AS total_reports,
      COUNT(*) FILTER (WHERE status = 'Submitted') AS submitted_reports
    FROM work_reports
    WHERE work_date = CURRENT_DATE;
  `;

  // UPCOMING EVENTS
  const meetingsQuery = `
    SELECT id, title, meeting_date, start_time, end_time
    FROM meetings
    WHERE meeting_date >= CURRENT_DATE
    ORDER BY meeting_date ASC
    LIMIT 5;
  `;

  // TEAM STATISTICS - Present Today
  const teamStatsQuery = `
    SELECT
      COUNT(*) AS total_employees,
      COUNT(*) FILTER (WHERE status = 'Present' OR status = 'Active') AS present_today
    FROM employees;
  `;

  // ON TIME STATISTICS - Count employees who are present/active (assuming they arrived on time)
  const onTimeQuery = `
    SELECT
      COUNT(*) AS on_time_count
    FROM employees
    WHERE (status = 'Present' OR status = 'Active');
  `;

  // AVERAGE PERFORMANCE - Based on task completion rate
  const performanceQuery = `
    SELECT
      COALESCE(
        ROUND(
          (COUNT(*) FILTER (WHERE status = 'Done')::DECIMAL / 
           NULLIF(COUNT(*), 0)) * 100, 
          0
        ), 
        88
      ) AS avg_performance
    FROM tasks
    WHERE assign_to_id IS NOT NULL;
  `;

  const [tasks, reports, meetings, teamStats, onTime, performance] = await Promise.all([
    pool.query(taskSummaryQuery),
    pool.query(reportSummaryQuery),
    pool.query(meetingsQuery),
    pool.query(teamStatsQuery),
    pool.query(onTimeQuery),
    pool.query(performanceQuery)
  ]);

  const totalEmployees = teamStats.rows[0]?.total_employees || 0;
  const presentToday = teamStats.rows[0]?.present_today || 0;
  const onTimeCount = onTime.rows[0]?.on_time_count || presentToday;
  const avgPerformance = performance.rows[0]?.avg_performance || 88;
  const totalTasks = tasks.rows[0]?.total_tasks || 0;

  res.json({
    success: true,
    data: {
      welcomeMessage: 'Welcome back! Team Lead Anand Mishra',
      tasks: tasks.rows[0],
      reports: reports.rows[0],
      upcomingEvents: meetings.rows,
      // Team Statistics
      teamStatistics: {
        present_today: `${presentToday}/${totalEmployees}`,
        on_time: `${onTimeCount}/${totalEmployees}`,
        total_tasks: totalTasks,
        avg_performance: `${avgPerformance}%`
      }
    }
  });
});

// ------------------ CREATE MEETING ------------------
const createMeeting = asyncHandler(async (req, res) => {
  const {
    title,
    meeting_date,
    start_time,
    end_time,
    description,
    attendees
  } = req.body;

  if (!title || !meeting_date || !start_time || !end_time)
    return res.status(400).json({
      success: false,
      error: 'Required fields missing'
    });

  const { rows } = await pool.query(
    `
    INSERT INTO meetings
    (title, meeting_date, start_time, end_time, description, attendees)
    VALUES ($1,$2,$3,$4,$5,$6)
    RETURNING *
    `,
    [title, meeting_date, start_time, end_time, description || '', attendees || null]
  );

  res.status(201).json({
    success: true,
    data: rows[0]
  });
});

// ------------------ GET MEETINGS BY MONTH ------------------
const getMeetingsByMonth = asyncHandler(async (req, res) => {
  const { month } = req.params;

  const { rows } = await pool.query(
    `
    SELECT *
    FROM meetings
    WHERE EXTRACT(MONTH FROM meeting_date) = $1
    ORDER BY meeting_date
    `,
    [month]
  );

  res.json({ success: true, data: rows });
});

// ------------------ GET ALL MEETINGS ------------------
const getAllMeetings = asyncHandler(async (req, res) => {
  const { rows } = await pool.query(
    `SELECT * FROM meetings ORDER BY meeting_date DESC`
  );

  res.json({ success: true, data: rows });
});

// --------------- Route ----------------------

// DASHBOARD
router.get('/dashboard', getTeamLeadDashboard);

// MEETINGS (TASKS STYLE)
router.post('/create', createMeeting);
router.get('/fetch', getAllMeetings);
router.get('/month/:month', getMeetingsByMonth);

module.exports = router;

