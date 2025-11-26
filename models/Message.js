import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  pageId: { type: String, required: true },
  userId: { type: String, required: true },
  role: { type: String, enum: ["user", "assistant"], required: true },
  content: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model("Message", messageSchema);
