import mongoose from "mongoose";

let EnrolledSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create a compound unique index to prevent duplicate enrollments
EnrolledSchema.index({ userId: 1, courseId: 1 }, { unique: true });

export default mongoose.model("Enrolled", EnrolledSchema);
