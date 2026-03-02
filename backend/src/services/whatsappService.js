const twilio = require("twilio");

let client = null;

const getClient = () => {
  if (client) {
    return client;
  }

  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;

  if (!sid || !token) {
    throw new Error("Twilio credentials are not configured");
  }

  client = twilio(sid, token);
  return client;
};

const sendWhatsAppAlert = async ({ to, from, body }) => {
  const twilioClient = getClient();
  return twilioClient.messages.create({
    to,
    from,
    body
  });
};

module.exports = { sendWhatsAppAlert };
