import { Router } from "express";
import {
  getAllDistricts,
  getDistrictStats,
  getCommunityReport,
} from "../controllers/districtController.js";

const router = Router();

// e.g., GET http://localhost:8000/api/districts
router.get("/districts", getAllDistricts);

// e.g., GET http://localhost:8000/api/districts/KANNAUJ/stats
router.get("/districts/:districtName/stats", getDistrictStats);

// e.g., GET http://localhost:8000/api/districts/KANNAUJ/community
router.get("/districts/:districtName/community", getCommunityReport);

export default router;
