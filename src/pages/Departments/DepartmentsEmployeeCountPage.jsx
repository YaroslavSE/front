import { useEffect, useState } from 'react';
import { getEmployeeCountByDepartment } from '../../api/departments.js';
const DepartmentsEmployeeCountPage = () => {
  const [departments, setDepartments] = useState([]);
  useEffect(() => {
    const loadDepartments = async () => {
      const data = await getEmployeeCountByDepartment();
      setDepartments(data);
    };

    loadDepartments();
  }, []);
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Всі співробітники</h2>
      <table className="table-auto w-full border-collapse border border-gray-400">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-400 px-4 py-2">ID Відділу</th>
            <th className="border border-gray-400 px-4 py-2">Назва відділу</th>
            <th className="border border-gray-400 px-4 py-2">Кількість робітників</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dep, i) => (
            <tr key={i} className="hover:bg-gray-100">
              <td className="text-center border border-gray-400 px-4 py-2">{dep.department_id}</td>
              <td className="text-center border border-gray-400 px-4 py-2">{dep.name}</td>
              <td className="text-center border border-gray-400 px-4 py-2">{dep.employee_count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default DepartmentsEmployeeCountPage;