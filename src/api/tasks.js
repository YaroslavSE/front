import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks';

export const fetchAllTasks = async () => {
  const response = await axios.get(`${API_URL}`);
  return response.data;
}

export const getTaskByDepartment = async (departmentId) => {
  const response = await axios.get(`${API_URL}/department/${departmentId}`);
  return response.data;
}

export const getTaskByPriority = async (priority) => {
  const response = await axios.get(`${API_URL}/priority/${priority}`);
  return response.data;
}

export const getTaskByStatus = async (status) => {
  const response = await axios.get(`${API_URL}/status/${status}`);
  return response.data;
}

export const getNearestTask = async () => {
  const response = await axios.get(`${API_URL}/nearest`);
  return response.data;
}

export const getUnassignedTasks = async () => {
  const response = await axios.get(`${API_URL}/unassigned`);
  return response.data;
}