import { Schema, model } from "mongoose";

const VitalSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, required: true },
  bp: String,
  sugar: Number,
  weight: Number,
  notes: String,
  createdAt: { type: Date, default: Date.now },
});

export default model("Vital", VitalSchema);
