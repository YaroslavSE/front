import { useState } from "react";
import { getNearestTask } from "../../api/tasks.js";
import { useEffect } from "react";
const TasksNearest = () => {
    const [nearestTask, setNearestTask] = useState();
    useEffect(() => {
        const loadTasks = async () => {
            const data = await getNearestTask();
            setNearestTask(data);            
        }
        loadTasks();
    }, []);

    return(
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Найближче завдання</h2>
            <table className="table-auto w-full border-collapse border border-gray-400">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border border-gray-400 px-4 py-2">ID Завдання</th>
                        <th className="border border-gray-400 px-4 py-2">Назва</th>
                        <th className="border border-gray-400 px-4 py-2">Опис</th>
                        <th className="border border-gray-400 px-4 py-2">Статус</th>
                        <th className="border border-gray-400 px-4 py-2">Пріорітет</th>
                        <th className="border border-gray-400 px-4 py-2">Виконавець</th>                        
                    </tr>
                </thead>
                <tbody>
                    {nearestTask && nearestTask.map((task, i) => (
                        <tr key={i} className="hover:bg-gray-100">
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
        </div>
    );
}

export default TasksNearest