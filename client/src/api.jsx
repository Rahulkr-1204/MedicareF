import axios from "axios";

const API = axios.create({
  baseURL: "https://medicaref.onrender.com", // backend base URL
});

// Automatically attach JWT token if present
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

/* ------------------ AUTH APIs ------------------ */
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);

/* ------------------ DOCTOR APIs ------------------ */
export const getDoctorPatients = () => API.get("/doctors/patients");
export const prescribeMedicine = (data) => API.post("/doctors/prescribe", data);
export const getDoctorPrescriptions = () => API.get("/doctors/prescriptions");

/* ------------------ PATIENT APIs ------------------ */
export const getPatientProfile = () => API.get("/patients/me");
export const getPatientPrescriptions = () => API.get("/patients/prescriptions");

/* ------------------ APPOINTMENT APIs ------------------ */
export const createAppointment = (data) => API.post("/appointments", data);
export const getAppointments = () => API.get("/appointments");
export const deleteAppointment = (id) => API.delete(`/appointments/${id}`);

export default API;

