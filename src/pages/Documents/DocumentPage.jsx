import {useState} from 'react';
import {fetchAllDocuments} from '../../api/documents.js';
import { useEffect } from 'react';
const DocumentPage = () => {
    const [documents, setDocuments] = useState();

    useEffect(() => {
        const loadDocuments = async () => {
            const data = await fetchAllDocuments();
            setDocuments(data);
        };

        loadDocuments();
    }, []);

    return(
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Всі Документи</h2>
            <table className="table-auto w-full border-collapse border border-gray-400">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border border-gray-400 px-4 py-2">ID</th>
                        <th className="border border-gray-400 px-4 py-2">Назва</th>
                        <th className="border border-gray-400 px-4 py-2">Тип</th>
                        <th className="border border-gray-400 px-4 py-2">ID автора</th>
                        <th className="border border-gray-400 px-4 py-2">Дата створення</th>
                        <th className="border border-gray-400 px-4 py-2">Шлях</th>
                        <th className="border border-gray-400 px-4 py-2">Рівень доступу</th>
                    </tr>
                </thead>
                <tbody>
                    {documents && documents.map((doc, i) => (
                        <tr key={i} className="hover:bg-gray-100">
                            <td className="border border-gray-400 px-4 py-2">{doc.document_id}</td>
                            <td className="border border-gray-400 px-4 py-2">{doc.title}</td>
                            <td className="border border-gray-400 px-4 py-2">{doc.type}</td>
                            <td className="border border-gray-400 px-4 py-2">{doc.author_id}</td>
                            <td className="border border-gray-400 px-4 py-2">{doc.creation_date}</td>
                            <td className="border border-gray-400 px-4 py-2">{doc.file_path}</td>
                            <td className="border border-gray-400 px-4 py-2">{doc.access_level}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default DocumentPage;