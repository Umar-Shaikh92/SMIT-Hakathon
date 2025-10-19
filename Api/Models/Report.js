import { Schema, model } from "mongoose";

const SummarySchema = new Schema({
  english: String,
  urdu: String,
});

const ReportSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  fileUrl: { type: String },
  fileName: { type: String },
  fileType: { type: String },
  reportType: { type: String },
  reportDate: { type: Date },
  rawText: { type: String },
  summary: SummarySchema,
  questions: [String],
  tips: [String],
  createdAt: { type: Date, default: Date.now },
});

export default model("Report", ReportSchema);
