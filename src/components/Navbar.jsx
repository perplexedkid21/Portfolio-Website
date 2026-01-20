function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md bg-white dark:bg-gray-900">
      <h1 className="text-xl font-bold text-black dark:text-white">
        Aryan Rangari
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="px-3 py-1 border rounded text-sm text-black dark:text-white"
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </nav>
  );
}

export default Navbar;
