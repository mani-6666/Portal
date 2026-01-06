import express from "express";
import { pool } from "../config/db.js";

const router = express.Router();

/* --------------------- SERVICE LAYER --------------------- */

const getAllLeavesService = async () => {
  const result = await pool.query(`
    SELECT
      l.id,
      e.name                                          AS employee,
      l.leave_type                                   AS type,
      l.requested_at                                 AS "requestedAt",
      TO_CHAR(l.from_date, 'YYYY-MM-DD')             AS "startDate",
      TO_CHAR(l.to_date, 'YYYY-MM-DD')               AS "endDate",
      (l.to_date - l.from_date + 1)                  AS days,
      l.status,
      l.reason,
      TO_CHAR(l.requested_at, 'YYYY-MM-DD')          AS "appliedDate"
    FROM leaves l
    JOIN employees e ON e.id = l.employee_id
    ORDER BY l.requested_at DESC
  `);

  return result.rows;
};


const approveLeaveService = async (leaveId, approverId) => {
  const result = await pool.query(`
    UPDATE leaves 
    SET 
      status = 'Approved', 
      approved_at = NOW(), 
      approved_by = $2 
    WHERE id = $1 
    RETURNING 
      id, 
      employee_id as "employeeId", 
      reason, 
      from_date as "fromDate", 
      to_date as "toDate", 
      status, 
      requested_at as "requestedAt",
      approved_at as "approvedAt",
      approved_by as "approvedBy"
  `, [leaveId, approverId || null]);
  
  return result.rows[0] || null;
};

const rejectLeaveService = async (leaveId, rejectorId, rejectionReason) => {
  const result = await pool.query(`
    UPDATE leaves 
    SET 
      status = 'Rejected', 
      rejected_at = NOW(), 
      rejected_by = $2,
      rejection_reason = $3
    WHERE id = $1 
    RETURNING 
      id, 
      employee_id as "employeeId", 
      reason, 
      from_date as "fromDate", 
      to_date as "toDate", 
      status, 
      requested_at as "requestedAt",
      rejected_at as "rejectedAt",
      rejected_by as "rejectedBy",
      rejection_reason as "rejectionReason"
  `, [leaveId, rejectorId || null, rejectionReason || "Not specified"]);

  return result.rows[0] || null;
};

/* --------------------- CONTROLLERS --------------------- */
const getAllLeavesController = async (req, res) => {
  try {
    const leaves = await getAllLeavesService();
    res.status(200).json(leaves);
  } catch (err) {
    console.error("Get leaves error: - leave.routes.js:84", err);
    res.status(500).json({ message: "Server error" });
  }
};


const approveLeaveController = async (req, res) => {
  try {
    const { leaveId } = req.params;
    const { approverId } = req.body;

    const approved = await approveLeaveService(leaveId, approverId);

    if (!approved) {
      return res.status(404).json({ success: false, message: "Leave request not found" });
    }

    return res.json({
      success: true,
      message: "Leave approved",
      data: approved
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

const rejectLeaveController = async (req, res) => {
  try {
    const { leaveId } = req.params;
    const { rejectorId, rejectionReason } = req.body;

    const rejected = await rejectLeaveService(leaveId, rejectorId, rejectionReason);

    if (!rejected) {
      return res.status(404).json({ success: false, message: "Leave request not found" });
    }

    return res.json({
      success: true,
      message: "Leave rejected",
      data: rejected
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

const getApprovedLeavesController = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        id, 
        employee_id as "employeeId", 
        reason, 
        from_date as "fromDate", 
        to_date as "toDate", 
        status, 
        requested_at as "requestedAt",
        approved_at as "approvedAt",
        approved_by as "approvedBy"
      FROM leaves 
      WHERE status = 'Approved'
    `);
    return res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

const getRejectedLeavesController = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        id, 
        employee_id as "employeeId", 
        reason, 
        from_date as "fromDate", 
        to_date as "toDate", 
        status, 
        requested_at as "requestedAt",
        rejected_at as "rejectedAt",
        rejected_by as "rejectedBy",
        rejection_reason as "rejectionReason"
      FROM leaves 
      WHERE status = 'Rejected'
    `);
    return res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

/* --------------------- ROUTES --------------------- */

router.get("/leaves", getAllLeavesController);
router.put("/leaves/:leaveId/approve", approveLeaveController);
router.put("/leaves/:leaveId/reject", rejectLeaveController);
router.get("/leaves/approved", getApprovedLeavesController);
router.get("/leaves/rejected", getRejectedLeavesController);

export default router;
