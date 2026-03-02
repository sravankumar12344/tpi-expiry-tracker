require("dotenv").config();

const cors = require("cors");
const cron = require("node-cron");
const express = require("express");

const connectDB = require("./config/db");
const alertRoutes = require("./routes/alertRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const expiryRoutes = require("./routes/expiryRoutes");
const recordRoutes = require("./routes/recordRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const errorHandler = require("./middleware/errorHandler");
const { runExpiryNotifier } = require("./jobs/expiryNotifier");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/upload", uploadRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/expiry", expiryRoutes);

app.use(errorHandler);

const startServer = async () => {
  await connectDB();

  const schedule = process.env.CRON_SCHEDULE || "0 9 * * *";
  cron.schedule(schedule, async () => {
    console.log("Running expiry notification cron");
    await runExpiryNotifier();
  });

  app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start backend:", error);
  process.exit(1);
});
