import axios from "axios";
import { authHeader } from "../utils/helpers";

const API = "/api/admin";

const getStats = async (token) => {
  const response = await axios.get(`${API}/stats`, authHeader(token));
  return response.data;
};

const getAllUsers = async (token) => {
  const response = await axios.get(`${API}/users`, authHeader(token));
  return response.data;
};

const deleteUser = async (id, token) => {
  const response = await axios.delete(`${API}/users/${id}`, authHeader(token));
  return response.data;
};

const getAllEvents = async (token) => {
  const response = await axios.get(`${API}/events`, authHeader(token));
  return response.data;
};

const deleteEvent = async (id, token) => {
  const response = await axios.delete(`${API}/events/${id}`, authHeader(token));
  return response.data;
};

export default { getStats, getAllUsers, deleteUser, getAllEvents, deleteEvent };
