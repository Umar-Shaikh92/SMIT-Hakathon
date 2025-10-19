// import Vital, { find } from "../Models/Vital.js";
import Vital from "../Models/Vital.js";

export async function addVital(req, res, next) {
  try {
    const userId = req.user.id;
    const { date, bp, sugar, weight, notes } = req.body;
    if (!date) return res.status(400).json({ error: "Date required" });

    const vital = new Vital({
      userId,
      date,
      bp,
      sugar: sugar ? Number(sugar) : undefined,
      weight: weight ? Number(weight) : undefined,
      notes
    });

    await vital.save();
    res.json(vital);
  } catch (err) { next(err); }
}

export async function getForUser(req, res, next) {
  try {
    const userId = req.user.id;
    const vitals = await Vital.find({ userId }).sort({ date: -1 });
    res.json(vitals);
  } catch (err) { next(err); }
}