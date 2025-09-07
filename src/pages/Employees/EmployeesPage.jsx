import { useEffect, useState } from 'react';
import { fetchAllEmployees } from '../../api/employees.js';

const EmployeesPage = () => {
    const [employees, setEmployees] = useState([]);
    useEffect(() => {
        const loadEmployees = async () => {
            const data = await fetchAllEmployees();
            setEmployees(data);
        };

        loadEmployees();
    }, []);
    
    return (<>
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Всі співробітники</h2>
            <table className="table-auto w-full border-collapse border border-gray-400">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border border-gray-400 px-4 py-2">ID</th>
                        <th className="border border-gray-400 px-4 py-2">Ім'я</th>
                        <th className="border border-gray-400 px-4 py-2">Прізвище</th>
                        <th className="border border-gray-400 px-4 py-2">Email</th>
                        <th className="border border-gray-400 px-4 py-2">Відділ</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((emp, i) => (
                        <tr key={i} className="hover:bg-gray-100">
                            <td className="border border-gray-400 px-4 py-2">{emp.employee_id}</td>
                            <td className="border border-gray-400 px-4 py-2">{emp.first_name}</td>
                            <td className="border border-gray-400 px-4 py-2">{emp.last_name}</td>
                            <td className="border border-gray-400 px-4 py-2">{emp.email}</td>
                            <td className="border border-gray-400 px-4 py-2">{emp.department_id}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </>);
}
export default EmployeesPage;