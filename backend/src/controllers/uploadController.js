const InspectionRecord = require("../models/InspectionRecord");
const { parseInspectionSheet } = require("../services/excelParser");
const { runExpiryNotifier } = require("../jobs/expiryNotifier");

const uploadExcel = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Excel file is required" });
    }

    const { records, skipped } = parseInspectionSheet(req.file.buffer);

    let inserted = 0;
    let updated = 0;

    for (const record of records) {
      const existing = await InspectionRecord.findOne({
        rcNo: record.rcNo,
        description: record.description,
        nextTestDate: record.nextTestDate
      });

      if (existing) {
        await InspectionRecord.updateOne(
          { _id: existing._id },
          {
            $set: {
              testDate: record.testDate,
              location: record.location,
              sourceFileName: req.file.originalname,
              lastAlertForDate: null
            }
          }
        );
        updated += 1;
      } else {
        await InspectionRecord.create({
          ...record,
          sourceFileName: req.file.originalname
        });
        inserted += 1;
      }
    }

    const alertSummary = await runExpiryNotifier();

    return res.status(201).json({
      message: "File processed successfully",
      totals: {
        parsed: records.length,
        inserted,
        updated,
        skipped: skipped.length
      },
      alerts: alertSummary,
      skipped
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { uploadExcel };
