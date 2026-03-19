import Resume from "../models/Resume.js";
import { generatePDF } from "../services/pdfService.js";
import { sendEmailWithPDF } from "../services/emailService.js";

// CREATE
export const createResume = async (req, res) => {
  try {
    const resume = await Resume.create(req.body);
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET
export const getResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GENERATE PDF
export const generateResumePDF = async (req, res) => {
  try {
    const pdfBuffer = await generatePDF(req.body);

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=resume.pdf",
    });

    res.send(pdfBuffer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// SEND EMAIL WITH PDF
export const sendResumeEmail = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required ❌" });
    }

    const pdfBuffer = await generatePDF(req.body);

    const result = await sendEmailWithPDF(email, pdfBuffer);

    if (result.success) {
      res.json({ message: "Email sent successfully ✅" });
    } else {
      res.status(500).json({ message: "Failed to send email ❌" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};