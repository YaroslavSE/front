import { useState } from 'react';
import { getTaskByStatus } from '../../api/tasks.js';

const TaskByStatus = () => {
    const [status, setStatus] = useState('Active');
    const [tasks, setTasks] = useState([]);

    const handleChange = (e) => {
        setStatus(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await getTaskByStatus(status);
            setTasks(data);
        } catch (error) {
            console.error('Помилка при отриманні даних:', error);
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <select
                    name="status"
                    value={status}
                    onChange={handleChange}
                    className="border p-2"
                >
                    <option value="Active">Активні</option>
                    <option value="Pending">Очікують</option>
                    <option value="Completed">Завершені</option>
                </select>
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                    Знайти
                </button>
            </form>
            {tasks.length > 0 && (
                <table className="table-auto border-collapse border border-gray-400 mt-4">
                    <thead className='bg-gray-200'>
                        <tr>
                            <th className="border border-gray-400 px-4 py-2">ID</th>
                            <th className="border border-gray-400 px-4 py-2">Назва</th>
                            <th className="border border-gray-400 px-4 py-2">Опис</th>
                            <th className="border border-gray-400 px-4 py-2">Приорітет</th>
                            <th className="border border-gray-400 px-4 py-2">Виконавець</th>
                        </tr>
                    </thead>
                    <tbody>
                        {//Array.isArray(employees)&&
                            tasks.map((task, i) => (
                                <tr key={i}>
                                    <td className="text-center border border-gray-400 px-4 py-2">{task.task_id}</td>
                                    <td className="text-center border border-gray-400 px-4 py-2">{task.title}</td>
                                    <td className="text-center border border-gray-400 px-4 py-2">{task.description}</td>
                                    <td className="text-center border border-gray-400 px-4 py-2">{task.priority}</td>
                                    <td className="text-center border border-gray-400 px-4 py-2">{task.assigned_to}</td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            )}
        </div>

    );
}

export default TaskByStatus;