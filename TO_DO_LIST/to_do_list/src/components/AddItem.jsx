import { FaPlus } from 'react-icons/fa';
import { useRef } from 'react';

const AddItem = ({ newItem, setNewItem, handleSubmit }) => {
    const inputRef = useRef();

    return (
        <form
            className="flex gap-3 items-center bg-gray-50 p-3 rounded-lg shadow-inner"
            onSubmit={handleSubmit}
        >
        <input
            autoFocus
            ref={inputRef}
            id='addItem'
            type='text'
            placeholder='Add a new task...'
            className="flex-grow border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            required
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
        />

        <button
            type='submit'
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow flex items-center justify-center transition"
            onClick={() => inputRef.current.focus()}
        >
            <FaPlus />
        </button>
    </form>
    )
}

export default AddItem