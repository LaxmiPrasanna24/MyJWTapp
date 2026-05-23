import axios from "axios";

const API = "http://localhost:5000";

export const loginUser = (data) => {
  return axios.post(`${API}/login`, data);
};

export const getDashboard = (token) => {
  return axios.get(`${API}/dashboard`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};