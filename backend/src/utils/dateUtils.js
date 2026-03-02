const EXCEL_EPOCH_OFFSET = 25569;
const MS_PER_DAY = 86400 * 1000;

const startOfDay = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

const addDays = (date, days) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

const parseExcelDate = (value) => {
  if (!value && value !== 0) {
    return null;
  }

  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return startOfDay(value);
  }

  if (typeof value === "number") {
    const jsDate = new Date((value - EXCEL_EPOCH_OFFSET) * MS_PER_DAY);
    if (!Number.isNaN(jsDate.getTime())) {
      return startOfDay(jsDate);
    }
  }

  if (typeof value === "string") {
    const parsed = new Date(value.trim());
    if (!Number.isNaN(parsed.getTime())) {
      return startOfDay(parsed);
    }
  }

  return null;
};

module.exports = {
  startOfDay,
  addDays,
  parseExcelDate
};
