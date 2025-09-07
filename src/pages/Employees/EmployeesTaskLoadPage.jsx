import { useEffect, useState } from 'react';
import { getEmployeesTaskLoad } from '../../api/employees.js';

const EmployeesTaskLoadPage = () => {
    const [employees, setEmployees] = useState([]);
    useEffect(() => {
        const loadEmployees = async () => {
            const data = await getEmployeesTaskLoad();
            setEmployees(data);
        };

        loadEmployees();
    }, []);
    return (
        <>
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Всі співробітники</h2>
            <table className="table-auto w-full border-collapse border border-gray-400">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border border-gray-400 px-4 py-2">ID</th>
                        <th className="border border-gray-400 px-4 py-2">Ім'я</th>
                        <th className="border border-gray-400 px-4 py-2">Прізвище</th>
                        <th className="border border-gray-400 px-4 py-2">Кількість задач</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((emp, i) => (
                        <tr key={i} className="hover:bg-gray-100">
                            <td className="border border-gray-400 px-4 py-2">{emp.employee_id}</td>
                            <td className="border border-gray-400 px-4 py-2">{emp.first_name}</td>
                            <td className="border border-gray-400 px-4 py-2">{emp.last_name}</td>
                            <td className="border border-gray-400 px-4 py-2">{emp.task_count}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    );
}

export default EmployeesTaskLoadPage;