import express from "express";
import {
  createResume,
  getResume,
  generateResumePDF,
  sendResumeEmail,
} from "../controllers/resumeController.js";

const router = express.Router();

// 🔥 IMPORTANT ORDER

// GENERATE PDF
router.post("/generate-pdf", generateResumePDF);

// SEND EMAIL
router.post("/send-email", sendResumeEmail);

// CREATE
router.post("/", createResume);

// GET BY ID
router.get("/:id", getResume);

export default router;