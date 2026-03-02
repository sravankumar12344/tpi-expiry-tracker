const InspectionRecord = require("../models/InspectionRecord");
const { addDays, startOfDay } = require("../utils/dateUtils");

const getDashboard = async (_req, res, next) => {
  try {
    const today = startOfDay(new Date());
    const in7Days = addDays(today, 7);

    const [
      totalRecords,
      overdue,
      expiringSoon,
      locationBreakdown,
      upcoming
    ] = await Promise.all([
      InspectionRecord.countDocuments(),
      InspectionRecord.countDocuments({ nextTestDate: { $lt: today } }),
      InspectionRecord.countDocuments({ nextTestDate: { $gte: today, $lte: in7Days } }),
      InspectionRecord.aggregate([
        { $group: { _id: "$location", count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      InspectionRecord.find({ nextTestDate: { $gte: today } })
        .sort({ nextTestDate: 1 })
        .limit(10)
        .lean()
    ]);

    res.json({
      stats: {
        totalRecords,
        overdue,
        expiringSoon
      },
      locationBreakdown: locationBreakdown.map((item) => ({
        location: item._id,
        count: item.count
      })),
      upcoming
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboard };
