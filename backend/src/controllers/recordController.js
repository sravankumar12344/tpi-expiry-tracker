const InspectionRecord = require("../models/InspectionRecord");
const { runExpiryNotifier } = require("../jobs/expiryNotifier");
const { parseExcelDate } = require("../utils/dateUtils");

const normalize = (value) => String(value || "").trim();

const createRecord = async (req, res, next) => {
  try {
    const description = normalize(req.body.description);
    const rcNo = normalize(req.body.rcNo);
    const location = normalize(req.body.location);
    const testDate = parseExcelDate(req.body.testDate);
    const nextTestDate = parseExcelDate(req.body.nextTestDate);

    if (!description || !rcNo || !location || !testDate || !nextTestDate) {
      return res.status(400).json({
        message:
          "description, rcNo, testDate, nextTestDate, and location are required"
      });
    }

    const existing = await InspectionRecord.findOne({
      rcNo,
      description,
      nextTestDate
    });

    if (existing) {
      return res.status(409).json({
        message: "Record already exists for this RC/SR No and next test date"
      });
    }

    const created = await InspectionRecord.create({
      description,
      rcNo,
      testDate,
      nextTestDate,
      location,
      sourceFileName: "manual-entry"
    });

    const alertSummary = await runExpiryNotifier();

    return res.status(201).json({
      message: "Record added successfully",
      record: created,
      alerts: alertSummary
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { createRecord };
