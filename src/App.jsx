import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'

import Navbar from './components/NavBar.jsx';
import EmployeesPage from './pages/Employees/EmployeesPage.jsx';
import EmployeesFilterPage from './pages/Employees/EmployeesFilterPage.jsx';
import EmployeesTaskLoadPage from './pages/Employees/EmployeesTaskLoadPage.jsx';
import CreateEmployeesPage from './pages/Employees/CreateEmployeesPage.jsx';
import DepartmentsPage from './pages/Departments/DepartmentsPage.jsx';
import DepartmentsEmployeeCountPage from './pages/Departments/DepartmentsEmployeeCountPage.jsx';
import DepartmentsUncompletedTasksPage from './pages/Departments/DepartmentsUncompletedPage.jsx';
import DepartmentsOverloadedPage from './pages/Departments/DepartmentsOverloadedPage.jsx';
import TasksPage from './pages/Tasks/TasksPage.jsx';
import TasksByDepartment from './pages/Tasks/TasksByDepartment.jsx';
import TasksByPriority from './pages/Tasks/TasksByPriority.jsx';
import TasksByStatus from './pages/Tasks/TasksByStatus.jsx';
import TasksNearest from './pages/Tasks/TasksNearest.jsx';
import TasksUnassigned from './pages/Tasks/TasksUnassigned.jsx';
import DocumentPage from './pages/Documents/DocumentPage.jsx';

function App() {
  

  return (
    <>
      <Router>
      <Navbar />
      <Routes>
        <Route path="/employees" element={<EmployeesPage />} />
        <Route path="/employees/filter" element={<EmployeesFilterPage />} />
        <Route path="/employees/task-load" element={<EmployeesTaskLoadPage />} />
        <Route path="/employees/create" element={<CreateEmployeesPage />} />

        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/departments/employee-count" element={<DepartmentsEmployeeCountPage />} />
        <Route path="/departments/uncompleted-tasks" element={<DepartmentsUncompletedTasksPage />} />
        <Route path="/departments/overloaded" element={<DepartmentsOverloadedPage />} />

        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/tasks/department" element={<TasksByDepartment />} />
        <Route path="/tasks/priority" element={<TasksByPriority />} />
        <Route path="/tasks/status" element={<TasksByStatus />} />
        <Route path="/tasks/nearest" element={<TasksNearest />} />
        <Route path="/tasks/unassigned" element={<TasksUnassigned />} />

        <Route path="/documents" element={<DocumentPage />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
