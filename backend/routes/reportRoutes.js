import express from "express"

import {
  createReport,
  getReport,
  updateLead,
} from "../controllers/reportController.js"

const router = express.Router()

router.post("/", createReport)
router.get("/:id", getReport)
router.put("/:id/lead", updateLead)

export default router