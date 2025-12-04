const Footer = ({ length }) => {
  return (
    <footer className="mt-6 text-center text-gray-500 text-sm">
      <p>{length} {length === 1 ? "Item" : "Items"} in your list</p>
    </footer>
  );
}

export default Footer;
