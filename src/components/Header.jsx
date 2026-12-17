import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="flex items-center justify-between bg-red-800 px-6 py-4 text-white">
      <h1 className="text-3xl font-bold">My Fashion</h1>
      <nav aria-label="Main navigation">
        <ul className="flex items-center gap-5">
          <li>
            <NavLink className={({isActive})=> isActive ? "text-red-500" : "text-green-500"} to="/">Home</NavLink>
          </li>
          <li>
            <NavLink className={({isActive})=> isActive ? "text-red-500" : "text-green-500"} to="/about">About</NavLink>
          </li>
          <li>
            <NavLink className={({isActive})=> isActive ? "text-red-500" : "text-green-500"} to="/contact">Contact</NavLink>
          </li>
          <li>
            <NavLink className={({isActive})=> isActive ? "text-red-500" : "text-green-500"} to="/products">Product</NavLink>
          </li>
        </ul>
      </nav>
      <div className=" flex items-center justify-center gap-3">
        <button className=" px-4 py-2 w-28 bg-red-700 rounded-xl text-white ">
          Login
        </button>
        <button className=" px-4 py-2 w-28 bg-blue-700 rounded-xl text-white ">
          Signup
        </button>
      </div>
    </header>
  );
};

export default Header;
