const Header = ({ title }) => {
  return (
    <header className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 p-4 rounded-lg shadow text-center mb-6">
      <h1 className="text-white text-3xl font-bold tracking-wide">
        {title}
      </h1>
    </header>
  );
}
export default Header;
