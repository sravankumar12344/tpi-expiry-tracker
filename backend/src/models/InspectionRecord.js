const mongoose = require("mongoose");

const inspectionRecordSchema = new mongoose.Schema(
  {
    description: { type: String, required: true, trim: true },
    rcNo: { type: String, required: true, trim: true },
    testDate: { type: Date, required: true },
    nextTestDate: { type: Date, required: true, index: true },
    location: { type: String, required: true, trim: true },
    sourceFileName: { type: String, default: "" },
    lastAlertForDate: { type: Date, default: null }
  },
  { timestamps: true }
);

inspectionRecordSchema.index({ rcNo: 1, nextTestDate: 1, description: 1 }, { unique: true });

module.exports = mongoose.model("InspectionRecord", inspectionRecordSchema);
