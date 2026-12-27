
import express from "express";

import {
  getJobs,
  getJobById,
} from "../controllers/jobController.js";

const router = express.Router();

// Get all jobs with filters and pagination
router.get("/", getJobs);

// Get one job by ID
router.get("/:id", getJobById);

export default router;
