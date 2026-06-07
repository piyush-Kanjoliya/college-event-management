import axios from "axios";

const API = "/api/events";

const getAllEvents = async () => {
  const response = await axios.get(API);
  return response.data;
};

const getEventById = async (id) => {
  const response = await axios.get(`${API}/${id}`);
  return response.data;
};

const createEvent = async (eventData, token) => {
  const response = await axios.post(API, eventData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

const updateEvent = async (id, eventData, token) => {
  const response = await axios.put(`${API}/${id}`, eventData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

const deleteEvent = async (id, token) => {
  const response = await axios.delete(`${API}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

const getMyEvents = async (token) => {
  const response = await axios.get(`${API}/organizer/my`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export default { getAllEvents, getEventById, getMyEvents, createEvent, updateEvent, deleteEvent };