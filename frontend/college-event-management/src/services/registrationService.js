import axios from "axios";
import { authHeader } from "../utils/helpers";

const API = "/api/registrations";

const registerForEvent = async (data, token) => {
  const response = await axios.post(API, data, authHeader(token));
  return response.data;
};

const getMyRegistrations = async (token) => {
  const response = await axios.get(`${API}/my`, authHeader(token));
  return response.data;
};

const cancelRegistration = async (id, token) => {
  const response = await axios.delete(`${API}/${id}`, authHeader(token));
  return response.data;
};

const getEventRegistrations = async (eventId, token) => {
  const response = await axios.get(`${API}/${eventId}`, authHeader(token));
  return response.data;
};

const updateRegistrationStatus = async (id, status, token) => {
  const response = await axios.put(`${API}/${id}/status`, { status }, authHeader(token));
  return response.data;
};

export default {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration,
  getEventRegistrations,
  updateRegistrationStatus,
};
