const InspectionRecord = require("../models/InspectionRecord");
const { addDays, startOfDay } = require("../utils/dateUtils");

const getExpiryList = async (req, res, next) => {
  try {
    const days = Number.parseInt(req.query.days, 10) || 7;
    const today = startOfDay(new Date());
    const endDate = addDays(today, days);

    const records = await InspectionRecord.find({
      nextTestDate: { $gte: today, $lte: endDate }
    })
      .sort({ nextTestDate: 1 })
      .lean();

    res.json({
      days,
      count: records.length,
      records
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getExpiryList };
