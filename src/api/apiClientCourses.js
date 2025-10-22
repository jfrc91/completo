import axios from "axios";

const apiClientCourses = axios.create({
  baseURL: process.env.REACT_APP_COURSES_API || "http://localhost:8082",
  headers: {
    "Content-Type": "application/json",
    "X-API-Key": process.env.REACT_APP_API_KEY || "14c878cb0d468b13d6ecc00bb6d332af",
  },
});

export default apiClientCourses;
