import Enrolled from "../models/Enrolled.js";

const EnrolledController = {
  async getEnrolled(req, res) {
    try {
      // let {id} = req.body;
      let id = req.user.id;
      let enrolled = await Enrolled.find({ userId: id }).populate("courseId");
      res.json(enrolled);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  async createEnrolled(req, res) {
    try {
      // let {userId,courseId} = req.body;
      let { courseId } = req.body;
      let userId = req.user.id;

      console.log("===== ENROLLMENT ATTEMPT =====");
      console.log("User ID:", userId);
      console.log("Course ID:", courseId);

      // Check if user is already enrolled in this course
      const existingEnrollment = await Enrolled.findOne({ userId, courseId });

      console.log(
        "Existing enrollment found:",
        existingEnrollment ? "YES" : "NO",
      );

      if (existingEnrollment) {
        console.log("⚠️ DUPLICATE ENROLLMENT PREVENTED");
        return res.status(400).json({
          message: "You are already enrolled in this course!",
          alreadyEnrolled: true,
        });
      }

      // Create new enrollment if not already enrolled
      console.log("✅ Creating new enrollment...");
      let enrolled = new Enrolled({ userId, courseId });
      await enrolled.save();
      console.log("✅ Enrollment created successfully:", enrolled._id);

      res.json({
        message: "Successfully enrolled in the course!",
        enrollment: enrolled,
      });
    } catch (err) {
      console.error("❌ ENROLLMENT ERROR:", err.message);
      res.status(500).json({ message: err.message });
    }
  },
};

export default EnrolledController;
