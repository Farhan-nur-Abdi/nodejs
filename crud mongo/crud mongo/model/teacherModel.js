import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  salary: {
    type: Number,
    required: true,
  }
}, { timestamps: true });

export default mongoose.model("Teacher", teacherSchema);
