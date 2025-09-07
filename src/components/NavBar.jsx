import { Link } from 'react-router-dom';
import { useState } from 'react';

const NavBar = () => {
    return (
        <nav className="bg-gray-800 text-white p-4">
            <ul className="flex space-x-4">
                {/* Employees */}
                <li className="relative group">
                    <Link
                        to="/employees"
                        className="hover:underline px-4 py-2 block w-40 text-center" // Фиксированная ширина 160px (w-40)
                    >
                        Робітники
                    </Link>

                    {/* Выпадающее меню с такой же шириной */}
                    <div className="absolute left-0 w-40 bg-gray-700 mt-0 p-2 rounded shadow-lg space-y-2 hidden group-hover:block">
                        <Link
                            to="/employees/filter"
                            className="block hover:bg-gray-600 p-2 rounded text-center"
                        >
                            Фільтр співробітників
                        </Link>
                        <Link
                            to="/employees/task-load"
                            className="block hover:bg-gray-600 p-2 rounded text-center"
                        >
                            Навантаження задачами
                        </Link>
                        <Link
                            to="/employees/create"
                            className="block hover:bg-gray-600 p-2 rounded text-center"
                        >
                            Створення співробітника
                        </Link>
                    </div>
                </li>
                {/* Department */}
                <li className="relative group">
                    <Link
                        to="/departments"
                        className="hover:underline px-4 py-2 block w-40 text-center" // Фиксированная ширина 160px (w-40)
                    >
                        Департаменти
                    </Link>

                    {/* Выпадающее меню с такой же шириной */}
                    <div className="absolute left-0 w-40 bg-gray-700 mt-0 p-2 rounded shadow-lg space-y-2 hidden group-hover:block">
                        <Link
                            to="/departments/employee-count"
                            className="block hover:bg-gray-600 p-2 rounded text-center"
                        >
                            Кількість працівників
                        </Link>
                        <Link
                            to="/departments/uncompleted-tasks"
                            className="block hover:bg-gray-600 p-2 rounded text-center"
                        >
                            Невиконані задачі
                        </Link>
                        <Link
                            to="/departments/overloaded"
                            className="block hover:bg-gray-600 p-2 rounded text-center"
                        >
                            Перевантажені відділи
                        </Link>
                    </div>
                </li>
                {/* Tasks */}
                <li className="relative group">
                    <Link
                        to="/tasks"
                        className="hover:underline px-4 py-2 block w-40 text-center" // Фиксированная ширина 160px (w-40)
                    >
                        Завдання
                    </Link>

                    {/* Выпадающее меню с такой же шириной */}
                    <div className="absolute left-0 w-40 bg-gray-700 mt-0 p-2 rounded shadow-lg space-y-2 hidden group-hover:block">
                        <Link
                            to="/tasks/department"
                            className="block hover:bg-gray-600 p-2 rounded text-center"
                        >
                            Завдання по відділу
                        </Link>
                        <Link
                            to="/tasks/priority"
                            className="block hover:bg-gray-600 p-2 rounded text-center"
                        >
                            Завдання за пріоритетом
                        </Link>
                        <Link
                            to="/tasks/status"
                            className="block hover:bg-gray-600 p-2 rounded text-center"
                        >
                            Завдання за статусом
                        </Link>
                        <Link
                            to="/tasks/nearest"
                            className="block hover:bg-gray-600 p-2 rounded text-center"
                        >
                            Найближче завдання
                        </Link>
                        <Link
                            to="/tasks/unassigned"
                            className="block hover:bg-gray-600 p-2 rounded text-center"
                        >
                            Невизначені завдання
                        </Link>
                    </div>
                </li>
                {/* {Document} */}
                <li className="relative group">
                    <Link
                        to="/documents"
                        className="hover:underline px-4 py-2 block w-40 text-center" // Фиксированная ширина 160px (w-40)
                    >
                        Документи
                    </Link>
                </li>
                {/* {Мeetengs} */}
                <li className="relative group">
                    <Link
                        to="/meetings"
                        className="hover:underline px-4 py-2 block w-40 text-center" // Фиксированная ширина 160px (w-40)
                    >
                        Мітинги
                    </Link>
                </li>
                {/* {Equipment} */}
                <li className="relative group">
                    <Link
                        to="/equipment"
                        className="hover:underline px-4 py-2 block w-40 text-center" // Фиксированная ширина 160px (w-40)
                    >
                        Обладнання
                    </Link>
                </li>
                {/* {Leaverequests} */}
                <li className="relative group">
                    <Link
                        to="/leaverequests"
                        className="hover:underline px-4 py-2 block w-40 text-center" // Фиксированная ширина 160px (w-40)
                    >
                        Відпустки
                    </Link>
                </li>
                {/* {Bussinesstrips} */}
                <li className="relative group">
                    <Link
                        to="/bussinesstrips"
                        className="hover:underline px-4 py-2 block w-40 text-center" // Фиксированная ширина 160px (w-40)
                    >
                        Відрядження
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default NavBar;