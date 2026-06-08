import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "";
const API = `${API_BASE}/api/auth`;

const register = async (userData) => {
  const response = await axios.post(`${API}/register`, userData);
  return response.data;
};

const login = async (userData) => {
  const response = await axios.post(`${API}/login`, userData);
  return response.data;
};

const getMe = async (token) => {
  const response = await axios.get(`${API}/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export default { register, login, getMe };