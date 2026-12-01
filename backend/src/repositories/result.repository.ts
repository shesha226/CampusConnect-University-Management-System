
import Result, { type ResultType } from "../models/Result";

// Find result by ID
export const findResultById = async (id: string) => {
  return Result.findById(id)
    .populate("student", "studentId firstName lastName email")
    .populate("course", "courseCode courseName credits");
};

// Find all results
export const findAllResults = async () => {
  return Result.find()
    .populate("student", "studentId firstName lastName email")
    .populate("course", "courseCode courseName credits")
    .sort({ createdAt: -1 });
};

// Find results by student
export const findResultsByStudent = async (
  studentId: string,
  publishedOnly = false
) => {
  const filter: Record<string, unknown> = {
    student: studentId,
  };

  if (publishedOnly) {
    filter.status = "published";
  }

  return Result.find(filter)
    .populate("student", "studentId firstName lastName email")
    .populate("course", "courseCode courseName credits")
    .sort({ academicYear: -1, semester: 1 });
};

// Find results by course
export const findResultsByCourse = async (courseId: string) => {
  return Result.find({ course: courseId })
    .populate("student", "studentId firstName lastName email")
    .populate("course", "courseCode courseName credits")
    .sort({ createdAt: -1 });
};

// Create a new result
export const createResult = async (
  resultData: Pick<
    ResultType,
    | "student"
    | "course"
    | "academicYear"
    | "semester"
    | "marks"
    | "grade"
    | "gpa"
  >
) => {
  return Result.create(resultData);
};

// Update result
export const updateResult = async (
  id: string,
  updateData: Partial<
    Pick<
      ResultType,
      "marks" | "grade" | "gpa" | "academicYear" | "semester"
    >
  >
) => {
  return Result.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });
};

// Delete result
export const deleteResult = async (id: string) => {
  return Result.findByIdAndDelete(id);
};

// Publish result
export const publishResult = async (id: string) => {
  return Result.findByIdAndUpdate(
    id,
    {
      status: "published",
      publishedAt: new Date(),
    },
    {
      new: true,
      runValidators: true,
    }
  );
};
