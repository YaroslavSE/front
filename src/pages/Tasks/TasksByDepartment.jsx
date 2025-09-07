import { useState } from 'react';
import { getTaskByDepartment } from '../../api/tasks.js';

const TasksByDepartment = () => {
    const [departmentId, setDepartmentId] = useState('');
    const handleDepartmentChange = (e) => {
        setDepartmentId(e.target.value);
    };
    const [tasks, setTasks] = useState([]);
    
    const handleSubmit = async (e) => {
            e.preventDefault();
            try {
                const data = await getTaskByDepartment(departmentId);
                setTasks(data);
            } catch (error) {
                console.error('Помилка при отриманні даних:', error);
            }
        };

    return (
        <div>
            <h2>Задачі відділів</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="departmentId"
                    placeholder="ID відділу"
                    value={departmentId}
                    onChange={handleDepartmentChange}
                    className="border p-2"
                />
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
                            <th className="border border-gray-400 px-4 py-2">Статус</th>
                            <th className="border border-gray-400 px-4 py-2">Пріорітет</th>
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
                                    <td className="text-center border border-gray-400 px-4 py-2">{task.status}</td>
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

export default TasksByDepartment;