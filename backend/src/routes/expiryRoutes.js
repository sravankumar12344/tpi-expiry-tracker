const express = require("express");
const { getExpiryList } = require("../controllers/expiryController");

const router = express.Router();

router.get("/", getExpiryList);

module.exports = router;
