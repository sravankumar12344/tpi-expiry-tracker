const express = require("express");
const multer = require("multer");
const { uploadExcel } = require("../controllers/uploadController");

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }
});

router.post("/excel", upload.single("file"), uploadExcel);

module.exports = router;
