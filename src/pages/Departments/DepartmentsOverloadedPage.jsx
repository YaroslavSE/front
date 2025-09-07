import { useEffect, useState } from 'react';
import { getOverloadedDepartments } from '../../api/departments.js';

const DepartmentsOverloadedPage = () => {
  const [departments, setDepartments] = useState([]);
  useEffect(() => {
    const loadDepartments = async () => {
      const data = await getOverloadedDepartments();
      setDepartments(data);
      console.log(data);
    };

    loadDepartments();
  }, []);
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Перевантажені</h2>
      <table className="table-auto w-full border-collapse border border-gray-400">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-400 px-4 py-2">ID</th>
            <th className="border border-gray-400 px-4 py-2">Назва відділу</th>
            <th className="border border-gray-400 px-4 py-2">Кількість задач</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dep, i) => (
            <tr key={i} className="hover:bg-gray-100">
              <td className="text-center border border-gray-400 px-4 py-2">{dep.department_id}</td>
              <td className="text-center border border-gray-400 px-4 py-2">{dep.department_name}</td>
              <td className="text-center border border-gray-400 px-4 py-2">{dep.task_count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default DepartmentsOverloadedPage;