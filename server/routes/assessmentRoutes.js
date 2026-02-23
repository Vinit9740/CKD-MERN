const express = require("express");
const Assessment = require("../models/Assessment");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

/**
 * ✅ Generate CKD medical report based on parameters
 */
function generateCKDReport(data) {
  let stage = "Stage 1";
  let risk = "low";

  const gfr = Number(data.gfr);

  if (gfr < 90 && gfr >= 60) {
    stage = "Stage 2";
    risk = "moderate";
  } else if (gfr < 60 && gfr >= 30) {
    stage = "Stage 3";
    risk = "moderate";
  } else if (gfr < 30 && gfr >= 15) {
    stage = "Stage 4";
    risk = "high";
  } else if (gfr < 15) {
    stage = "Stage 5";
    risk = "high";
  }

  let recommendations = [];

  if (risk === "low") {
    recommendations = [
      "Maintain a healthy lifestyle",
      "Annual kidney function monitoring",
      "Stay well hydrated",
      "Limit salt intake"
    ];
  } else if (risk === "moderate") {
    recommendations = [
      "Consult a nephrologist",
      "Strict blood pressure control",
      "Monitor kidney function every 3–6 months",
      "Manage blood sugar levels carefully"
    ];
  } else {
    recommendations = [
      "Immediate nephrologist consultation required",
      "Frequent kidney monitoring",
      "Review medications affecting kidneys",
      "Prepare for advanced renal care options"
    ];
  }

  return {
    stage,
    riskLevel: risk,
    summary: `Your kidney function indicates ${stage} Chronic Kidney Disease with a ${risk.toUpperCase()} risk level.`,
    recommendations
  };
}

/**
 * ✅ CREATE ASSESSMENT + GENERATE REPORT
 */
router.post("/", auth, async (req, res) => {
  try {
    // Generate medical report
    const report = generateCKDReport(req.body);

    // Save assessment with report
    const assessment = await Assessment.create({
      patientId: req.body.patientId,
      bloodPressure: req.body.bloodPressure,
      bloodGlucose: req.body.bloodGlucose,
      creatinine: req.body.creatinine,
      bun: req.body.bun,
      gfr: req.body.gfr,
      proteinuria: req.body.proteinuria,
      diabetes: req.body.diabetes,
      hypertension: req.body.hypertension,

      stage: report.stage,
      riskLevel: report.riskLevel,
      summary: report.summary,
      recommendations: report.recommendations
    });

    // Send report immediately to frontend
    res.json(assessment);
  } catch (error) {
    console.error("Assessment creation failed:", error);
    res.status(500).json({ message: "Failed to generate medical report" });
  }
});

/**
 * ✅ GET ALL REPORTS FOR A USER
 */
router.get("/:patientId", auth, async (req, res) => {
  try {
    const reports = await Assessment.find({
      patientId: req.params.patientId
    }).sort({ createdAt: -1 });

    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch reports" });
  }
});

module.exports = router;
