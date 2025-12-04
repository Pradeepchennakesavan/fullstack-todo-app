import { FaTrashAlt } from 'react-icons/fa';

const LineItem = ({ item, handleCheck, handleDelete }) => {
    return (
        <li className="flex items-center justify-between bg-gray-50 rounded-lg p-3 shadow hover:shadow-md transition">
            <div className="flex items-center gap-3">
                <input
                type="checkbox"
                onChange={() => handleCheck(item.id)}
                checked={item.checked}
                className="w-5 h-5 accent-blue-600 cursor-pointer"
                />

                <label
                className={`text-lg cursor-pointer ${
                    item.checked ? "line-through text-gray-400" : "text-gray-700"
                }`}
                onDoubleClick={() => handleCheck(item.id)}
                >
                {item.item}
                </label>
            </div>

            <FaTrashAlt
                onClick={() => handleDelete(item.id)}
                className="text-red-500 cursor-pointer hover:text-red-700 transition"
                role="button"
                tabIndex="0"
                aria-label={`Delete ${item.item}`}
            />
        </li>

    )
}

export default LineItem