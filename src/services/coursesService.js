import apiClientCourses from "../api/apiClientCourses";

// Helper: try to extract a course-detail object from various possible wrappers
const extractDetail = (data) => {
  if (!data) return null;
  // If it's an array, try to find the first item that looks like a course
  if (Array.isArray(data)) {
    for (const it of data) {
      if (it && (it.id || it.fullname || it.shortname)) return it;
    }
    return data[0] || null;
  }

  // Known wrapper keys that may contain the actual object
  const wrapperKeys = ['course', 'item', 'data', 'result', 'payload', 'body'];
  for (const k of wrapperKeys) {
    if (data[k]) {
      const found = extractDetail(data[k]);
      if (found) return found;
    }
  }

  // Arrays under common properties
  if (Array.isArray(data.courses) && data.courses.length) return extractDetail(data.courses);
  if (Array.isArray(data.items) && data.items.length) return extractDetail(data.items);

  // If the object itself looks like a course, return it
  if (data.id || data.fullname || data.shortname) return data;

  // Otherwise return the original payload as fallback
  return data;
};

export const coursesService = {
  getAll: async () => {
    // Try a few common variants to request the full course list from backends
    // that paginate by default. Many Moodle-like APIs support a 'perpage' or
    // similar param (0 = all) or an 'includehidden' flag. Try them in order
    // and fall back to the simplest call.
    const attempts = [
      { params: { perpage: 0 } },
      { params: { limit: 0 } },
      { params: { includehidden: true, perpage: 0 } },
      { params: { includehidden: true } },
      {},
    ];
    for (const opt of attempts) {
      try {
        const res = await apiClientCourses.get("/api/core_course_get_courses", opt);
        if (!res || !res.data) continue;
        const data = res.data;
        // If server returned an array or an object with items/courses, accept it
        const arr = Array.isArray(data) ? data : (data.items || data.courses || data || []);
        // If we got more than a small page (e.g. > 50) or any non-empty result,
        // accept it as the full list. Otherwise continue trying other params.
        if (Array.isArray(arr) && arr.length > 0) return data;
        // If it's an object but has items/courses property as empty, still accept
        if (data && (data.items || data.courses)) return data;
      } catch (err) {
        // ignore and try next
      }
    }
    // As a last resort, do the plain call (shouldn't normally reach here)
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
  // Fetch detailed course information from backend
  getCourseDetail: async (courseId) => {
    // Accept either a plain id or an object (course) and extract a sensible id.
    const resolveId = (arg) => {
      if (arg === null || arg === undefined) return null;
      if (typeof arg === 'object') {
        return arg.courseid ?? arg.courseId ?? arg.id ?? arg.cid ?? null;
      }
      return arg;
    };
    const cid = resolveId(courseId);
    if (!cid) {
      throw new Error('courseid requerido');
    }
    // Try common query param names (courseid, id) to be resilient to backend variants.
    try {
      const res = await apiClientCourses.get("/api/course/detail", { params: { courseid: cid } });
      // Normalize and return a sensible object (or the raw payload as fallback)
      return extractDetail(res.data) || res.data;
    } catch (err) {
      // If the first attempt failed, try with 'id' param as some backends expect that.
      try {
        const res2 = await apiClientCourses.get("/api/course/detail", { params: { id: cid } });
        return extractDetail(res2.data) || res2.data;
      } catch (err2) {
        // Re-throw the last error to be handled by caller
        throw err2 || err;
      }
    }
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
