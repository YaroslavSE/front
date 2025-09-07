import { useEffect, useState } from 'react';
import { fetchAllDepartments } from '../../api/departments.js';

const DepartmentsPage = () => {
    const [departments, setDepartments] = useState([]);
    useEffect(() => {
        const loadDepartments = async () => {
            const data = await fetchAllDepartments();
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
                        <th className="border border-gray-400 px-4 py-2">ID</th>
                        <th className="border border-gray-400 px-4 py-2">Назва відділу</th>
                        <th className="border border-gray-400 px-4 py-2">ID Менеджера</th>
                    </tr>
                </thead>
                <tbody>
                    {departments.map((dep, i) => (
                        <tr key={i} className="hover:bg-gray-100">
                            <td className="text-center border border-gray-400 px-4 py-2">{dep.department_id}</td>
                            <td className="text-center border border-gray-400 px-4 py-2">{dep.name}</td>
                            <td className="text-center border border-gray-400 px-4 py-2">{dep.manager_id}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default DepartmentsPage;