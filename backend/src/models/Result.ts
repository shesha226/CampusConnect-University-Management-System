
import mongoose, { Schema, Document } from "mongoose";

export interface ResultType extends Document {
  student: mongoose.Types.ObjectId;
  course: mongoose.Types.ObjectId;
  academicYear: string;
  semester: number;
  marks: number;
  grade: string;
  gpa: number;
  status: "pending" | "published";
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const resultSchema = new Schema<ResultType>(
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

    academicYear: {
      type: String,
      required: true,
      trim: true,
    },

    semester: {
      type: Number,
      required: true,
      min: 1,
      max: 2,
    },

    marks: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    grade: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },

    gpa: {
      type: Number,
      required: true,
      min: 0,
      max: 4,
    },

    status: {
      type: String,
      enum: ["pending", "published"],
      default: "pending",
    },

    publishedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);


resultSchema.index(
  {
    student: 1,
    course: 1,
    academicYear: 1,
    semester: 1,
  },
  {
    unique: true,
  }
);

const Result = mongoose.model<ResultType>(
  "Result",
  resultSchema
);

export default Result;
