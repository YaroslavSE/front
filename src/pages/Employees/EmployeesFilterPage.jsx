import { useState } from 'react';
import { getEmployeesByFilter } from '../../api/employees.js';

const EmployeesFilterPage = () => {
    const [filters, setFilters] = useState({
        departmentId: '',
        hireDateFrom: '',
        hireDateTo: '',
        status: ''
    });

    const [employees, setEmployees] = useState([]);

    const handleChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await getEmployeesByFilter(filters);
            setEmployees(data);
        } catch (error) {
            console.error('Помилка при отриманні даних:', error);
        }
    };

    return (
        <div>
            <h2>Фільтр співробітників</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="departmentId"
                    placeholder="ID відділу"
                    value={filters.departmentId}
                    onChange={handleChange}
                    className="border p-2"
                />
                <input
                    type="date"
                    name="hireDateFrom"
                    value={filters.hireDateFrom}
                    onChange={handleChange}
                    className="border p-2"
                />
                <input
                    type="date"
                    name="hireDateTo"
                    value={filters.hireDateTo}
                    onChange={handleChange}
                    className="border p-2"
                />
                <select
                    name="status"
                    value={filters.status}
                    onChange={handleChange}
                    className="border p-2"
                >
                    <option value="">Всі</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                    Знайти
                </button>
            </form>

            {employees.length > 0 && (
                <table className="table-auto border-collapse border border-gray-400 mt-4">
                    <thead>
                        <tr>
                            <th className="border border-gray-400 px-4 py-2">ID</th>
                            <th className="border border-gray-400 px-4 py-2">Ім'я</th>
                            <th className="border border-gray-400 px-4 py-2"> Прізвище</th>
                            <th className="border border-gray-400 px-4 py-2">Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {//Array.isArray(employees)&&
                         employees.map((emp, i) => (
                            <tr key={i}>
                                <td className="border px-4 py-2">{emp.employee_id}</td>
                                <td className="border px-4 py-2">{emp.first_name}</td>
                                <td className="border px-4 py-2">{emp.last_name}</td>
                                <td className="border px-4 py-2">{emp.email}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default EmployeesFilterPage;