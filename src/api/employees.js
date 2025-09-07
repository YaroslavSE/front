import axios from 'axios';

const API_URL = 'http://localhost:5000/api/employees';

export const fetchAllEmployees = async () => {
  const response = await axios.get(`${API_URL}`);
  return response.data;
};

export const getEmployeesByFilter = async (filters) => {
  const params = {};

  if (filters.departmentId) params.departmentId = filters.departmentId;
  if (filters.hireDateFrom) params.hireDateFrom = filters.hireDateFrom;
  if (filters.hireDateTo) params.hireDateTo = filters.hireDateTo;
  if (filters.status) params.status = filters.status;

  const response = await axios.get(`${API_URL}`, { params });
  console.log(response.data);
  return response.data;
};

export const getEmployeesTaskLoad = async () => {
  const response = await axios.get(`${API_URL}/task-load`);
  return response.data;
};

export const createEmployee = async (employeeData) => {
  const response = await axios.post(`${API_URL}/create`, employeeData);
  return response.data;
}