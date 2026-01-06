import express from "express";
import { pool } from "../config/db.js";


const router = express.Router();

/* =====================================================
   SERVICE LAYER
===================================================== */
const statusMap = {
  "todo": "Assigned",
  "assigned": "Assigned",
  "in progress": "In Progress",
  "in-progress": "In Progress",
  "done": "Completed",
  "completed": "Completed"
};


const getRecentTasksService = async () => {
  const result = await pool.query(`
    SELECT 
      t.id,
      t.title AS title,
      t.project,
      e.name AS assignee,
      t.deadline,
      t.status
    FROM tasks t
    JOIN employees e ON t.employee_id = e.id
    ORDER BY t.id DESC
    LIMIT 15
  `);

  return result.rows;
};



const getAllTasksService = async () => {
  const result = await pool.query(`
    SELECT 
      t.id,
      t.title,
      t.project AS project,
      t.priority,
      e.name AS assignee,
      t.deadline,
      t.status
    FROM tasks t
    JOIN employees e ON t.employee_id = e.id
    ORDER BY t.deadline ASC
  `);

  return result.rows;
};

/**
 * Get all tasks and convert them into Kanban structure
 */
const getTaskBoardService = async () => {
  const result = await pool.query(`
  SELECT 
  t.id,
  t.title AS title,
  t.project AS category,
  t.priority,                      -- ✅ FIX
  e.name AS assignee,
  t.deadline AS date,
  t.status,
  CASE 
    WHEN t.status = 'Completed' THEN 100
    WHEN t.status = 'In Progress' THEN 60
    ELSE 0
  END AS progress
FROM tasks t
JOIN employees e ON t.employee_id = e.id
ORDER BY t.deadline ASC;

  `);

  const board = { toDo: [], inProgress: [], done: [] };

  result.rows.forEach(task => {
    const mappedTask = {
      id: task.id,
      title: task.title,
      project: task.category,
      priority: task.priority,
      assignee: task.assignee,
      date: task.date,
      progress: task.progress
    };

    if (task.status === "Assigned" || task.status === "Pending") {
      board.toDo.push(mappedTask);
    } else if (task.status === "In Progress") {
      board.inProgress.push(mappedTask);
    } else if (task.status === "Completed") {
      board.done.push(mappedTask);
    }
  });

  return board;
};

/**
 * Create new task
 */
const createTaskService = async (data) => {
  const result = await pool.query(
    `INSERT INTO tasks 
     (employee_id, project, title, priority, deadline, status)
     VALUES ($1, $2, $3, $4, $5, 'Assigned')
     RETURNING id`,
    [
      data.employeeId,
      data.project,
      data.title,
      data.priority || "Medium",
      data.deadline
    ]
  );
  return result.rows[0];
};


/**
 * Update task status
 */
const updateTaskService = async (taskId, data) => {
  const key = data.status?.toLowerCase();
  const finalStatus = statusMap[key] || data.status;

  const result = await pool.query(
    `UPDATE tasks SET status = $1 WHERE id = $2 RETURNING id`,
    [finalStatus, taskId]
  );
  return result.rows[0] || null;
};


/**
 * Delete task
 */
const deleteTaskService = async (taskId) => {
  const result = await pool.query(
    "DELETE FROM tasks WHERE id = $1",
    [taskId]
  );
  return result.rowCount > 0;
};

/**
 * Unified search: Task + Project + Employee + Status
 */
const unifiedSearchService = async (keyword) => {
   const clean = keyword.replace("-", " ").toLowerCase();
  const q = `%${clean}%`;

  const result = await pool.query(`
    SELECT 
      t.id,
      t.title,
      t.project AS category,
      t.priority,
      e.name AS assignee,
      t.deadline AS date,
      t.status,
      CASE 
        WHEN t.status = 'Completed' THEN 100
        WHEN t.status = 'In Progress' THEN 60
        ELSE 0
      END AS progress
    FROM tasks t
    JOIN employees e ON t.employee_id = e.id
    WHERE 
      LOWER(t.title) LIKE $1
      OR LOWER(t.project) LIKE $1
      OR LOWER(e.name) LIKE $1
      OR LOWER(t.status) LIKE $1
      OR LOWER(t.priority) LIKE $1
    ORDER BY t.deadline ASC
  `, [q]);

  const board = { toDo: [], inProgress: [], done: [] };

  result.rows.forEach(task => {
    const mappedTask = {
      id: task.id,
      title: task.title,
      project: task.category,
      priority: task.priority,
      assignee: task.assignee,
      date: task.date,
      progress: task.progress
    };

    if (task.status === "Assigned" || task.status === "Pending") {
      board.toDo.push(mappedTask);
    } else if (task.status === "In Progress") {
      board.inProgress.push(mappedTask);
    } else if (task.status === "Completed") {
      board.done.push(mappedTask);
    }
  });

  return board;
};

/* =====================================================
   CONTROLLER LAYER
===================================================== */

const getRecentTasksController = async (req, res) => {
  try {
    const data = await getRecentTasksService();
    return res.json({
      success: true,
      data
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};



const getAllTasksController = async (req, res) => {
  try {
    const data = await getAllTasksService();
    return res.json({ success: true, data });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};


const getTaskBoardController = async (req, res) => {
  try {
    const data = await getTaskBoardService();
    return res.json({ success: true, data });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

const createTaskController = async (req, res) => {
  try {
    const task = await createTaskService(req.body);
    return res.status(201).json({
      success: true,
      message: "Task created",
      data: task
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

const updateTaskController = async (req, res) => {
  try {
    const { taskId } = req.params;
    const updated = await updateTaskService(taskId, req.body);

    if (!updated) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    return res.json({ success: true, message: "Task updated" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

const deleteTaskController = async (req, res) => {
  try {
    const { taskId } = req.params;
    const deleted = await deleteTaskService(taskId);

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    return res.json({ success: true, message: "Task deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

const unifiedSearchController = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: "Search query (q) is required"
      });
    }

    const data = await unifiedSearchService(q);

    return res.json({ success: true, data });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

/* =====================================================
   ROUTES
===================================================== */

router.get("/tasks-board", getTaskBoardController);
router.get("/search", unifiedSearchController);
router.post("/tasks", createTaskController);
router.patch("/tasks/:taskId", updateTaskController);
router.delete("/tasks/:taskId", deleteTaskController);
router.get("/tasks-all", getAllTasksController);
router.get("/tasks-recent", getRecentTasksController);



export default router;
