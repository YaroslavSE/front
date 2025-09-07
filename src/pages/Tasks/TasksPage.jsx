import { useEffect, useState } from 'react';
import { fetchAllTasks } from '../../api/tasks.js';

const TasksPage = () => {
    const [tasks, setTasks] = useState([]);
        useEffect(() => {
            const loadTasks = async () => {
                const data = await fetchAllTasks();
                setTasks(data);
            };
    
            loadTasks();
        }, []);
    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Всі співробітники</h2>
            <table className="table-auto w-full border-collapse border border-gray-400">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border border-gray-400 px-4 py-2">ID Завдання</th>
                        <th className="border border-gray-400 px-4 py-2">Назва</th>
                        <th className="border border-gray-400 px-4 py-2">Опис</th>
                        <th className="border border-gray-400 px-4 py-2">ID виконавця</th>
                        <th className="border border-gray-400 px-4 py-2">ID керівника</th>
                        <th className="border border-gray-400 px-4 py-2">Строк призначення</th>
                        <th className="border border-gray-400 px-4 py-2">Статус</th>
                        <th className="border border-gray-400 px-4 py-2">Пріоритет</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map((task, i) => (
                        <tr key={i} className="hover:bg-gray-100">
                            <td className="text-center border border-gray-400 px-4 py-2">{task.task_id}</td>
                            <td className="text-center border border-gray-400 px-4 py-2">{task.title}</td>
                            <td className="text-center border border-gray-400 px-4 py-2">{task.description}</td>
                            <td className="text-center border border-gray-400 px-4 py-2">{task.assigned_id}</td>
                            <td className="text-center border border-gray-400 px-4 py-2">{task.creator_id}</td>
                            <td className="text-center border border-gray-400 px-4 py-2">{task.due_date}</td>
                            <td className="text-center border border-gray-400 px-4 py-2">{task.status}</td>
                            <td className="text-center border border-gray-400 px-4 py-2">{task.priority}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default TasksPage;