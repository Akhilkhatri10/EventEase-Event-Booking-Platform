
import axios from "axios";

const API_BASE = "http://localhost:5000/api/events";


// Create a new event
export const createEvent = async (data) => {
  const response = await axios.post(`${API_BASE}`, data, {
    withCredentials: true,
  });
  return response.data;
};


// Update an existing event by ID
export const updateEvent = async (id, data) => {
  const response = await axios.patch(`${API_BASE}/${id}`, data, {
    withCredentials: true,
  });
  return response.data;
};


// Get a single event by ID
export const getSingleEvent = async (id) => {
  const response = await axios.get(`${API_BASE}/${id}`, {
    withCredentials: true,
  });
  return response.data;
};


// Get all events
export const getAllEvents = async () => {
  const response = await axios.get(`${API_BASE}/all`, {
    withCredentials: true,
  });
  return response.data;
};


// Delete an event by ID
export const deleteEvent = async (id) => {
  const response = await axios.delete(`${API_BASE}/${id}`, {
    withCredentials: true,
  });
  return response.data;
};
