import User from "../models/User";
import Course from "../models/Course";


export const countTotalUsers = async () => {
  return User.countDocuments();
}

export const countTotalStudents = async () => {
  return User.countDocuments({ role: "student" });
}

export const countTotalLecturers = async () => {
  return User.countDocuments({ role: "lecturer" });
}

export const countTotalAdmins = async () => {
  return User.countDocuments({ role: "admin" });
}


export const countActiveUsers = async () => {
  return User.countDocuments({ isActive: true });
}

export const countInactiveUsers = async () => {
  return User.countDocuments({ isActive: false });
}

export const countTotalCourses = async () => {
  return Course.countDocuments();
}

export const findRecentUsers = async () => {
  return User.find()
    .select("username email role isActive createdAt")
    .sort({ createdAt: -1 })
    .limit(5)
    .lean();
};