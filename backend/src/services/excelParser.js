const xlsx = require("xlsx");
const { parseExcelDate } = require("../utils/dateUtils");

const REQUIRED_HEADERS = [
  "Description of Tools and Tackles",
  "RC No",
  "Test Date",
  "Next Test Date",
  "Location"
];

const normalize = (value) => String(value || "").trim();

const parseInspectionSheet = (buffer) => {
  const workbook = xlsx.read(buffer, { type: "buffer" });
  const sheetName = workbook.SheetNames[0];

  if (!sheetName) {
    throw new Error("Excel file has no worksheet");
  }

  const worksheet = workbook.Sheets[sheetName];
  const rows = xlsx.utils.sheet_to_json(worksheet, { defval: "" });

  if (!rows.length) {
    return { records: [], skipped: [] };
  }

  const headers = Object.keys(rows[0]);
  const missing = REQUIRED_HEADERS.filter((h) => !headers.includes(h));

  if (missing.length) {
    throw new Error(`Missing required columns: ${missing.join(", ")}`);
  }

  const records = [];
  const skipped = [];

  rows.forEach((row, index) => {
    const description = normalize(row["Description of Tools and Tackles"]);
    const rcNo = normalize(row["RC No"]);
    const testDate = parseExcelDate(row["Test Date"]);
    const nextTestDate = parseExcelDate(row["Next Test Date"]);
    const location = normalize(row["Location"]);

    if (!description || !rcNo || !testDate || !nextTestDate || !location) {
      skipped.push({
        rowNumber: index + 2,
        reason: "One or more required values are invalid or empty"
      });
      return;
    }

    records.push({
      description,
      rcNo,
      testDate,
      nextTestDate,
      location
    });
  });

  return { records, skipped };
};

module.exports = { parseInspectionSheet };
