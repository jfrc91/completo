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
  
  getCategories: async () => {
    const res = await apiClientCourses.get("/api/core_course_get_categories");
    return res.data;
  },

  getCoursesByField: async (field, value) => {
    // backend expects field and value query params
    const res = await apiClientCourses.get("/api/core_course_get_courses_by_field", {
      params: { field, value },
    });
    return res.data;
  },
  // Try a server-side search endpoint first; if unavailable, fall back to fetching all and filtering client-side
  search: async (q) => {
    // Prefer a server-side search endpoint when available, but always ensure
    // a global result by falling back to fetching all courses and filtering
    // client-side. This guarantees the search input can find any course in
    // the database even if the backend search is restricted.
    const ql = (q || '').toLowerCase();
    try {
      const res = await apiClientCourses.get("/api/core_course_search", { params: { q, includehidden: true } });
      const data = res.data;
      const list = Array.isArray(data) ? data : (data.items || data.courses || data || []);
      // If server returned nothing, fall back to client-side global filtering
      if (!list || list.length === 0) {
        throw new Error('server-empty');
      }
      return list;
    } catch (err) {
      // Fallback: retrieve all and filter client-side, request includehidden if supported
      const all = await apiClientCourses.get("/api/core_course_get_courses", { params: { includehidden: true } });
      const list = all.data || [];
      const arr = Array.isArray(list) ? list : (list.items || list.courses || list || []);
      return arr.filter((c) => {
        const name = (c.fullname || c.displayname || c.shortname || '').toLowerCase();
        return name.includes(ql);
      });
    }
  },
};
