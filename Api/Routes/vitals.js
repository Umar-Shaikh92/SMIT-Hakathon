import { Router } from "express";
const router = Router();
import auth from "../Middleware/auth.js";
import { addVital, getForUser } from "../Controllers/vitalsController.js";

router.post("/add", auth, addVital);
router.get("/user", auth, getForUser);

export default router;
