import Enrollment from "../models/Enrollment";


export const createEnrollment = async (studentId: string, courseId: string) => {
    return await Enrollment.create({ student: studentId, course: courseId });
};

export const findEnrollmentByStudentAndCourse = async (studentId: string, courseId: string) => {
    return await Enrollment.findOne({ student: studentId, course: courseId });
};

export const findEnrollmentsByCourse = async (courseId: string) => {
    return await Enrollment.find({ course: courseId }).populate("student");
}

export const countEnrolledStudentsByCourse = async (courseId: string) => {
    return Enrollment.countDocuments({ course: courseId, status: "Enrolled" });
};

export const getCourseEnrollmentStatistics = async () => {
  return Enrollment.aggregate([
    {
      $match: {
        status: "Enrolled",
      },
    },
    {
      $group: {
        _id: "$course",
        totalStudents: { $sum: 1 },
      },
    },
    {
      $lookup: {
        from: "courses",
        localField: "_id",
        foreignField: "_id",
        as: "courseDetails",
      },
    },
    {
      $unwind: "$courseDetails",
    },
    {
      $project: {
        _id: 0,
        courseId: "$_id",
        courseName: "$courseDetails.courseName",
        courseCode: "$courseDetails.courseCode",
        totalStudents: 1,
      },
    },
    {
      $sort: {
        totalStudents: -1,
      },
    },
  ]);
};