const mongoose = require("mongoose");

const assessmentSchema = new mongoose.Schema({
  patientId: mongoose.Schema.Types.ObjectId,

  bloodPressure: Number,
  bloodGlucose: Number,
  creatinine: Number,
  bun: Number,
  gfr: Number,
  proteinuria: String,
  diabetes: Boolean,
  hypertension: Boolean,

  // ✅ GENERATED REPORT DATA
  riskLevel: String,
  stage: String,
  summary: String,
  recommendations: [String],

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Assessment", assessmentSchema);
