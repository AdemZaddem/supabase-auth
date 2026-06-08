import { Link } from "react-router-dom";

const NavBar = () => {
  
  return (
    <div className="w-full shadow fixed top-0 left-0 right-0 z-50 bg-white">
      <div className="flex mx-auto justify-between p-4 items-center max-w-[1200px] ">
        <h1 className="text-2xl">Notiq</h1>
        <div className="flex gap-4">
          <a  href="#home" className="text-gray-500">Home</a>
          <a href="#features" className="text-gray-500">Features</a>
        </div>
        <div className="flex gap-4 items-center">
          <Link to={'/login'} className="bg-black rounded-[12px] px-3 text-white py-1 transition hover:bg-black/80 cursor-pointer">Login</Link>
          <Link to={'/signup'} className="border border-gray-400 rounded-[12px] px-3 py-1 transition hover:bg-gray-100 cursor-pointer">Sign Up</Link>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
