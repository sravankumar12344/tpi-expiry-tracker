const express = require("express");
const { runAlertsNow, sendTestAlert } = require("../controllers/alertController");

const router = express.Router();

router.post("/test", sendTestAlert);
router.post("/run", runAlertsNow);

module.exports = router;
