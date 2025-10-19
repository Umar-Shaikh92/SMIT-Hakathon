import { Router } from "express";
const router = Router();
import { analyzeAndSave, getById, getForUser } from "../Controllers/reportsController.js";
import upload from "../Middleware/upload.js";
import auth from "../Middleware/auth.js";

router.post("/analyze", auth, upload.single("report"), analyzeAndSave);
router.get("/:id", auth, getById);
router.get("/user", auth, getForUser);


export default router;
