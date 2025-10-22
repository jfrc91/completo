import apiClientCourses from "../api/apiClientCourses";

export const coursesService = {
  getAll: async () => {
    const res = await apiClientCourses.get("/api/core_course_get_courses");
    return res.data;
  },

  getEnrolledUsers: async (courseId) => {
    const res = await apiClientCourses.get("/api/core_course_get_enrolled_users", {
      params: { courseid: courseId },
    });
    return res.data;
  },

  getUserCourses: async (userId) => {
    const res = await apiClientCourses.get("/api/core_enrol_get_users_courses", {
      params: { userid: userId },
    });
    return res.data;
  },
};
