const InspectionRecord = require("../models/InspectionRecord");
const { sendWhatsAppAlert } = require("../services/whatsappService");
const { addDays, startOfDay } = require("../utils/dateUtils");

const buildAlertMessage = (record) => {
  const nextDate = new Date(record.nextTestDate).toLocaleDateString("en-IN");
  return [
    "TPI Expiry Alert",
    `Description: ${record.description}`,
    `RC No: ${record.rcNo}`,
    `Location: ${record.location}`,
    `Next Test Date: ${nextDate}`
  ].join("\n");
};

const runExpiryNotifier = async () => {
  const to = process.env.ALERT_WHATSAPP_TO;
  const from = process.env.TWILIO_WHATSAPP_FROM;
  const summary = {
    checked: 0,
    sent: 0,
    failed: 0,
    skippedNoConfig: false
  };

  if (!to || !from) {
    console.warn("WhatsApp recipient or sender not configured. Skipping cron alerts.");
    summary.skippedNoConfig = true;
    return summary;
  }

  const today = startOfDay(new Date());
  const in7Days = addDays(today, 7);

  const records = await InspectionRecord.find({
    nextTestDate: { $gte: today, $lte: in7Days },
    $or: [
      { lastAlertForDate: null },
      { $expr: { $ne: ["$lastAlertForDate", "$nextTestDate"] } }
    ]
  }).lean();

  summary.checked = records.length;

  for (const record of records) {
    const body = buildAlertMessage(record);

    try {
      await sendWhatsAppAlert({ to, from, body });
      await InspectionRecord.updateOne(
        { _id: record._id },
        { $set: { lastAlertForDate: record.nextTestDate } }
      );
      summary.sent += 1;
      console.log(`WhatsApp alert sent for ${record.rcNo}`);
    } catch (error) {
      summary.failed += 1;
      console.error(`Failed to send alert for ${record.rcNo}:`, error.message);
    }
  }

  return summary;
};

module.exports = { runExpiryNotifier };
