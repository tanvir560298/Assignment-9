import React from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { useContext } from "react";
import { AuthContext } from "../providers/AuthProvider";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-green-600 font-semibold"
      : "text-gray-600 hover:text-green-600";
  const { user, logOut } = useContext(AuthContext);

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="container mx-auto flex items-center justify-between px-4">
        <div className="navbar-start w-auto">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to="/" className={linkClass} end>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/games" className={linkClass}>
                  Games
                </NavLink>
              </li>
              <li>
                <NavLink to="/installations" className={linkClass}>
                  Installation
                </NavLink>
              </li>
            </ul>
          </div>

          <div className="flex gap-2 items-center">
            <figure className="h-10 w-10 flex items-center justify-center">
              <img
                src={logo}
                alt="AppStore Logo"
                className="h-full w-full object-contain"
              />
            </figure>

            <Link to="/" className="text-xl font-bold text-green-700">
              AppStore
            </Link>
          </div>
        </div>

        <div className="navbar-center hidden lg:flex w-auto">
          <ul className="menu menu-horizontal px-1 gap-2">
            <li>
              <NavLink to="/" className={linkClass} end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/games" className={linkClass}>
                Games
              </NavLink>
            </li>
            <li>
              <NavLink to="/installations" className={linkClass}>
                Installation
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="navbar-end w-auto flex items-center gap-3">
          {!user ? (
            <>
              <NavLink
                to="/login"
                className="btn btn-outline btn-success btn-sm"
              >
                Login
              </NavLink>

              <NavLink to="/register" className="btn btn-success btn-sm">
                Register
              </NavLink>
            </>
          ) : (
            <>
              <Link
                to="/my-profile"
                className="flex items-center gap-2 hover:opacity-80"
              >
                <img
                  src={user?.photoURL || "https://i.ibb.co/4pDNDk1/avatar.png"}
                  alt="User"
                  className="w-9 h-9 rounded-full object-cover border"
                />
                <span className="hidden sm:block font-semibold text-gray-700">
                  {user?.displayName || "User"}
                </span>
              </Link>

              <button
                onClick={logOut}
                className="btn btn-error btn-sm text-white"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
