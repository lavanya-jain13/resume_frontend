import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api/resumes" });

// Save resume
export const saveResume = (data) => API.post("/", data);

// AI Suggestions
export const getSuggestions = (resumeText) =>
  API.post("/suggest", { resumeText });

// Fetch all resumes (optional)
export const getResumes = () => API.get("/");
