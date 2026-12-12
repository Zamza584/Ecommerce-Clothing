import { Link } from "react-router";

const NavBar = () => {
  return (
    <div className="flex justify-center h-12 bg-gray-800 w-full p-2 text-white">
      <div className="mr-60">Logo</div>
      <ul className="flex w-[30%] justify-between">
        <Link to={"/"}>Home</Link>
        <Link to={"/products"}>Products</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/contact"}>Contact</Link>
      </ul>
    </div>
  );
};

export default NavBar;
