import { FaBell, FaMoon, FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="bg-white h-20 shadow flex justify-between items-center px-8">

      <input
        placeholder="Pesquisar..."
        className="border rounded-xl p-3 w-96"
      />

      <div className="flex gap-5 items-center">

        <FaBell size={22} />

        <FaMoon size={22} />

        <FaUserCircle size={35} />

      </div>

    </header>
  );
};

export default Navbar;