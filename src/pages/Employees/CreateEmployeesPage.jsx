import { useState } from 'react';
import { createEmployee } from '../../api/employees';

const CreateEmployeesPage = () => {
    const [employee, setEmployee] = useState({
        first_name: '',
        last_name: '',
        position: '',
        department_id: '',
        email: '',
        phone: '',
        hire_date: '',
        status: ''
    });

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createEmployee(employee);
            alert('Співробітник створений!');
        } catch (error) {
            console.error('Помилка при створенні:', error);
        }
    };

    return (
        <div>
            <h2>Додати нового співробітника</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="first_name" placeholder="Ім'я" value={employee.first_name} onChange={handleChange} className="border p-2 ml-[5px]" />
                <input name="last_name" placeholder="Прізвище" value={employee.last_name} onChange={handleChange} className="border p-2 ml-[5px]" />
                <input name="position" placeholder="Позиція" value={employee.position} onChange={handleChange} className="border p-2 ml-[5px]" />
                <input name="department_id" placeholder="ID відділу" value={employee.department_id} onChange={handleChange} className="border p-2 ml-[5px]" />
                <input name="email" placeholder="Email" value={employee.email} onChange={handleChange} className="border p-2 ml-[5px]" />
                <input name="phone" placeholder="Номер телефону" value={employee.phone} onChange={handleChange} className="border p-2 ml-[5px]" />
                <input type="date" name="hire_date" value={employee.hire_date} onChange={handleChange} className="border p-2 ml-[5px]" />
                <select name="status" value={employee.status} onChange={handleChange} className="border p-2 ml-[5px]">
                    <option value="">Оберіть статус</option>
                    <option value="Active">Активний</option>
                    <option value="Inactive">Неактивний</option>
                </select>
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded ml-[5px]">Додати</button>
            </form>
        </div>
    );
}

export default CreateEmployeesPage;