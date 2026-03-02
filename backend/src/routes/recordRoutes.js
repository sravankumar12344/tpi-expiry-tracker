const express = require("express");
const { createRecord } = require("../controllers/recordController");

const router = express.Router();

router.post("/", createRecord);

module.exports = router;
