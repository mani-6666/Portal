import express from "express";
import { pool } from "../config/db.js";

const router = express.Router();

const getAllEmployeesService = async () => {
  const result = await pool.query("SELECT * FROM employees");
  return result.rows;
};

const getAllEmployeesController = async (req, res) => {
  try {
    const data = await getAllEmployeesService();
    return res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

router.get("/manager/employees", getAllEmployeesController);
export default router;
