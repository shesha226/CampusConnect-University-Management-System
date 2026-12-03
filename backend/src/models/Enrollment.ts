
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const enrollmentSchema = new Schema(
  {
    student: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    course: {
      type: Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    status: {
      type: String,
      enum: ["Enrolled", "Withdrawn", "Completed"],
      default: "Enrolled",
      required: true,
    },

    enrolledAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Prevent duplicate enrollment for the same student and course
enrollmentSchema.index(
  { student: 1, course: 1 },
  { unique: true }
);

export type EnrollmentType = InferSchemaType<
  typeof enrollmentSchema
>;

const Enrollment =
  mongoose.models.Enrollment ||
  mongoose.model("Enrollment", enrollmentSchema);

export default Enrollment;
