import LineItem from './LineItem';

const ItemList = ({ items, handleCheck, handleDelete }) => {
    return (
        <ul className="mt-4 space-y-3">
            {items.map((item) => (
                <LineItem
                key={item.id}
                item={item}
                handleCheck={handleCheck}
                handleDelete={handleDelete}
                />
            ))}
        </ul>

    )
}

export default ItemList