import Report from "../Models/Report.js";
import { uploadFile } from "../Utils/cloudinary.js";
import { analyzeHealthReport } from "../Utils/gemini.js";
import fs from "fs";

export const getById = async (req, res, next) => {
  try {
    const rep = await Report.findById(req.params.id).lean();
    if (!rep) return res.status(404).json({ error: "Report not found" });
    res.json(rep);
  } catch (err) {
    next(err);
  }
};

export const getForUser = async (req, res, next) => {
  try {
    const userId = req.user.id;
    // return all reports for user
    const reports = await Report.find({ userId })
      .sort({ reportDate: -1, createdAt: -1 })
      .lean();
    res.json(reports);
  } catch (err) {
    next(err);
  }
};

export const analyzeAndSave = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { reportType, reportDate } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ error: "No file uploaded" });

    // Upload to Cloudinary
    const uploadRes = await uploadFile(file.path, "healthmate_reports");
    const fileUrl = uploadRes.secure_url;

    // ✅ Extract text if PDF
    let rawText = null;
    if (file.mimetype === "application/pdf") {
      try {
        const { default: pdfParse } = await import("pdf-parse");
        const buffer = fs.readFileSync(file.path);
        const data = await pdfParse(buffer);
        rawText = data.text;
        console.log("✅ PDF text extracted successfully");
      } catch (err) {
        console.warn("⚠️ Failed to extract PDF text:", err);
      }
    }

    // Clean up local file
    fs.unlink(file.path, () => {});

    // Optional: include vitals
    const vitals = req.body.vitals ? JSON.parse(req.body.vitals) : null;

    // ✅ Send text instead of URL if we have it
    const geminiResult = await analyzeHealthReport({
      fileUrl: rawText ? null : fileUrl,
      rawText,
      vitals,
      reportMeta: { reportType, reportDate },
    });

    const summary = {
      english: geminiResult.english || "",
      urdu: geminiResult.urdu || "",
    };

    const report = new Report({
      userId,
      fileUrl,
      fileName: file.originalname,
      fileType: file.mimetype,
      reportType,
      reportDate: reportDate || undefined,
      rawText,
      summary,
      questions: geminiResult.questions || [],
      tips: geminiResult.tips || [],
    });

    await report.save();
    res.json(report);
  } catch (err) {
    next(err);
  }
};
