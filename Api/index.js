import express from 'express';
import { connectDB } from './ConnectDB/connectDB.js';
import authRoute from './Routes/authRoute.js'
import cookieParser from 'cookie-parser';
import cors from 'cors';
// 
import { config } from 'dotenv';
import mongoose from "mongoose";
import path from "path";
import reportsRoutes from "./Routes/reports.js";
import vitalsRoutes from "./Routes/vitals.js";
import errorHandler from "./Middleware/errorHandler.js";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
config();
// 
const app = express();
const PORT = process.env.PORT || 7000;

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use('/api/auth', authRoute);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// routes
app.use("/api/reports", reportsRoutes);
app.use("/api/vitals", vitalsRoutes);
// health check
app.get('/', (req, res) => res.send("HealthMate API running"));

// error handler
app.use(errorHandler);

app.listen(PORT, () => {
  connectDB();
  console.log("OK From Backend 😉");
});

