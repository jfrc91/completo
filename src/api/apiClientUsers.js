import axios from "axios";

const apiClientUsers = axios.create({
  baseURL: process.env.REACT_APP_USERS_API || "http://localhost:8081",
  headers: {
    "Content-Type": "application/json",
    "X-API-Key": process.env.REACT_APP_API_KEY || "14c878cb0d468b13d6ecc00bb6d332af",
  },
});

export default apiClientUsers;
