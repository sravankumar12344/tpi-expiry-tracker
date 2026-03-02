const { runExpiryNotifier } = require("../jobs/expiryNotifier");
const { sendWhatsAppAlert } = require("../services/whatsappService");

const sendTestAlert = async (req, res, next) => {
  try {
    const to = req.body?.to || process.env.ALERT_WHATSAPP_TO;
    const from = process.env.TWILIO_WHATSAPP_FROM;

    if (!to || !from) {
      return res.status(400).json({
        message: "Configure ALERT_WHATSAPP_TO and TWILIO_WHATSAPP_FROM in .env"
      });
    }

    const body = [
      "TPI Test Alert",
      "This is a manual test message from TPI Expiry Monitoring System.",
      `Time: ${new Date().toLocaleString("en-IN")}`
    ].join("\n");

    const result = await sendWhatsAppAlert({ to, from, body });

    return res.status(200).json({
      message: "Test WhatsApp alert sent",
      sid: result.sid,
      status: result.status,
      to: result.to
    });
  } catch (error) {
    return next(error);
  }
};

const runAlertsNow = async (_req, res, next) => {
  try {
    const summary = await runExpiryNotifier();
    return res.status(200).json({
      message: "Expiry notifier executed",
      alerts: summary
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  sendTestAlert,
  runAlertsNow
};
