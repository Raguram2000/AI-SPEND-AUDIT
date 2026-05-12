import express from "express"

import {
  createReport,
  getReport,
  updateLead,
} from "../controllers/reportController.js"

const router = express.Router()

// Create report
router.post("/", createReport)

// Get report by shareId
router.get("/:id", getReport)

// Save lead/email
router.put("/:id/lead", updateLead)

export default router