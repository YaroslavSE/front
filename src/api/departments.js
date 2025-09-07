import axios from 'axios';

const API_URL = 'http://localhost:5000/api/departments';

export const fetchAllDepartments = async () => {
  const response = await axios.get(`${API_URL}`);
  return response.data;
}

export const getEmployeeCountByDepartment = async () => {
  const response = await axios.get(`${API_URL}/employee-count`);
  return response.data;
};

export const getUncompletedTaskCountByDepartment = async () => {
  const response = await axios.get(`${API_URL}/uncompleted-tasks`);
  return response.data;
};

export const getOverloadedDepartments = async () => {
  const response = await axios.get(`${API_URL}/overloaded`);
  return response.data;
};