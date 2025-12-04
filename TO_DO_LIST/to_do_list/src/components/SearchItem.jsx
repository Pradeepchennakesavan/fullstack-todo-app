const SearchItem = ({ search, setSearch }) => {
    return (
        <form
            className="mt-5 mb-4"
            onSubmit={(e) => e.preventDefault()}
            >
            <input
                id='search'
                type='text'
                role='searchbox'
                placeholder='Search...'
                className="w-full border border-gray-300 rounded-lg px-4 py-2 shadow focus:ring-2 focus:ring-indigo-500 outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </form>

    )
}

export default SearchItem