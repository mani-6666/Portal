import { pool } from "./db.js";
import {
  employees,
  leaveRequests,
  approvedLeaves,
  rejectedLeaves,
  performanceReviews,
  tasks,
  projects,
  project as projectData
} from "../data/dummyData.js";

const createTables = async () => {
  const queries = [
    `CREATE TABLE IF NOT EXISTS employees (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      role VARCHAR(255),
      email VARCHAR(255) UNIQUE
    );`,
    `CREATE TABLE IF NOT EXISTS leaves (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER REFERENCES employees(id),
  leave_type VARCHAR(50),          -- NEW
  reason TEXT,
  from_date DATE,
  to_date DATE,
  status VARCHAR(50) DEFAULT 'Pending',
  requested_at DATE,
  approved_at DATE,
  approved_by INTEGER,
  rejected_at DATE,
  rejected_by INTEGER,
  rejection_reason TEXT
);
`,
    `CREATE TABLE IF NOT EXISTS performance_reviews (
      id SERIAL PRIMARY KEY,
      employee_id INTEGER REFERENCES employees(id),
      rating INTEGER,
      comment TEXT,
      reviewed_by INTEGER,
      month INTEGER,
      year INTEGER
    );`,
    `CREATE TABLE IF NOT EXISTS tasks (
      id SERIAL PRIMARY KEY,
      employee_id INTEGER REFERENCES employees(id),
      project VARCHAR(255),
      priority VARCHAR(50),
      title VARCHAR(255),
      deadline DATE,
      status VARCHAR(50)
    );`,
    `CREATE TABLE IF NOT EXISTS projects (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      description TEXT,
      assigned_to INTEGER[]
    );`,
    `CREATE TABLE IF NOT EXISTS project_tasks (
      id SERIAL PRIMARY KEY,
      project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
      task_name VARCHAR(255),
      status VARCHAR(50),
      deadline DATE
    );`
  ];

  for (const query of queries) {
    await pool.query(query);
  }
};

const seedData = async () => {
  try {
    // Check if data exists to prevent overwriting
    const { rows: empRows } = await pool.query("SELECT COUNT(*) FROM employees");
    if (parseInt(empRows[0].count) > 0) {
      console.log("Database already seeded. Skipping seed. - initDb.js:80");
      return;
    }

    // To force re-seed, uncomment the following line:
    // await pool.query("TRUNCATE TABLE employees, leaves, performance_reviews, tasks, projects, project_tasks RESTART IDENTITY CASCADE");
    console.log("Seeding database... - initDb.js:86");

    for (const emp of employees) {
      await pool.query(
        "INSERT INTO employees (id, name, role, email) VALUES ($1, $2, $3, $4)",
        [emp.id, emp.name, emp.role, emp.email]
      );
    }
    await pool.query("SELECT setval('employees_id_seq', (SELECT MAX(id) FROM employees))");

    const allLeaves = [
      ...leaveRequests.map(l => ({ ...l, status: 'Pending' })),
      ...approvedLeaves.map(l => ({ ...l, status: 'Approved' })),
      ...rejectedLeaves.map(l => ({ ...l, status: 'Rejected' }))
    ];

    for (const leave of allLeaves) {
      await pool.query(
        `INSERT INTO leaves 
(employee_id, leave_type, reason, from_date, to_date, status, requested_at,
 approved_at, approved_by, rejected_at, rejected_by, rejection_reason)
VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
`,
        [
  leave.employeeId,
  leave.leaveType,              // NEW
  leave.reason,
  leave.fromDate,
  leave.toDate,
  leave.status,
  leave.requestedAt,
  leave.approvedAt || null,
  leave.approvedBy || null,
  leave.rejectedAt || null,
  leave.rejectedBy || null,
  leave.rejectionReason || null
]

      );
    }

    for (const review of performanceReviews) {
      await pool.query(
        `INSERT INTO performance_reviews (employee_id, rating, comment, reviewed_by, month, year)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [review.employeeId, review.rating, review.comment, review.reviewedBy, review.month, review.year]
      );
    }

    for (const task of tasks) {
      await pool.query(
        `INSERT INTO tasks (employee_id, project, priority,title, deadline, status)
         VALUES ($1, $2, $3, $4, $5,$6)`,
        [task.employeeId, task.project,task.priority, task.title, task.deadline, task.status]
      );
    }

    for (const proj of projects) {
      await pool.query(
        `INSERT INTO projects (id, name, description, assigned_to)
         VALUES ($1, $2, $3, $4)`,
        [proj.id, proj.name, proj.description, proj.assignedTo]
      );
    }
    await pool.query("SELECT setval('projects_id_seq', (SELECT MAX(id) FROM projects))");

    for (const p of projectData) {
      if (p.tasks) {
        for (const t of p.tasks) {
          await pool.query(
            `INSERT INTO project_tasks (project_id, task_name, status, deadline)
                     VALUES ($1, $2, $3, $4)`,
            [p.id, t.taskName, t.status, t.deadline]
          );
        }
      }
    }

    console.log("Database seeded successfully. - initDb.js:164");
  } catch (error) {
    console.error("Error seeding database: - initDb.js:166", error);
  }
};

export const initDb = async () => {
  try {
    await createTables();
    await seedData();
    console.log("Database initialized. - initDb.js:174");
  } catch (error) {
    console.error("Database initialization failed: - initDb.js:176", error);
  }
};
