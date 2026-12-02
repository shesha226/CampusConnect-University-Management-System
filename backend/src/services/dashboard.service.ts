
import {
    countTotalUsers,
    countTotalStudents,
    countTotalLecturers,
    countTotalAdmins,
    countActiveUsers,
    countInactiveUsers,
    countTotalCourses,
    findRecentUsers,
} from "../repositories/dashboard.repository";

export const getAdminDashboardStats = async () => {
  const [
    totalUsers,
    totalStudents,
    totalLecturers,
    totalAdmins,
    activeUsers,
    inactiveUsers,
    totalCourses,
    recentUsers,
  ] = await Promise.all([
    countTotalUsers(),
    countTotalStudents(),
    countTotalLecturers(),
    countTotalAdmins(),
    countActiveUsers(),
    countInactiveUsers(),
    countTotalCourses(),
    findRecentUsers(),
  ]);

  return {
    totalUsers,
    totalStudents,
    totalLecturers,
    totalAdmins,
    activeUsers,
    inactiveUsers,
    totalCourses,
    recentUsers,
  };
};
