
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
    const links = [
  {
    title: "Home",
    link: "/",
  },

  {
    title: "All Books",
    link: "/all-books",
  },
  {
    title: "Cart",
    link: "/cart",
  },
  {
    title: "Profile",
    link: "/profile",
  },
];
  return (
    <div className="flex items-center justify-between bg-white/40 backdrop-blur-md text-gray-900 px-8 py-4 rounded-xl shadow-lg">
      <Link to="/" className="flex items-center">
        <img
          className="h-10 me-4"
          src="https://img.pikbest.com/origin/09/13/98/42ApIkbEsTvQy.png!w700wp"
          alt="logo"
        />
        <h1 className="text-2xl font-semibold">BookHeaven</h1>
      </Link>

      <div className="nav-links-bookheaven flex items-center gap-4 ">
        <div className="flex gap-4">
            {links.map((items,i)=>(
            <Link
            to={items.link}
            className="hover:text-yellow-600 hover:underline transition-all duration-300 " key={i}>
                {items.title}{" "}
            </Link>
            ))}
        </div>
         <div className="flex gap-4">
            <Link
                    to="/LogIn"
                    className="px-4 py-2 rounded-lg bg-white  text-gray-900 font-semibold border border-gray-300
                     hover:bg-gray-100 transition-all duration-300">
            LogIn
            </Link>
            <Link
                    to="/SignUp"
                    className="px-4 py-2 rounded-lg bg-yellow-600 text-white font-semibold 
                     hover:bg-black transition-all duration-300">
            SignUp
            </Link>
</div>

      </div>
    </div>
  );
};

export default Navbar;