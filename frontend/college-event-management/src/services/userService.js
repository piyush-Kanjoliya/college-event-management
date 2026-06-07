import axios from "axios";
import { authHeader } from "../utils/helpers";

const API = "/api/users";

const getProfile = async (token) => {
  const response = await axios.get(`${API}/profile`, authHeader(token));
  return response.data;
};

const updateProfile = async (data, token) => {
  const response = await axios.put(`${API}/profile`, data, authHeader(token));
  return response.data;
};

const changePassword = async (data, token) => {
  const response = await axios.put(`${API}/change-password`, data, authHeader(token));
  return response.data;
};

export default { getProfile, updateProfile, changePassword };
