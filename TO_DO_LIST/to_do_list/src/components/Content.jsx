import ItemList from "./ItemList"

const Content = ({ items, handleCheck, handleDelete }) => {
    return (
        <>
            {items.length ? (
                <ItemList
                items={items}
                handleCheck={handleCheck}
                handleDelete={handleDelete}
                />
            ) : (
                <p className="text-center text-gray-500 mt-8 text-lg">
                Your list is empty ✨
                </p>
            )}
        </>

    )
}

export default Content