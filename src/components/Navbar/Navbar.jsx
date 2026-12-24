import React, { use } from "react";
import { Link, NavLink } from "react-router";
import AuthContext from "../../contexts/AuthContext";

const Navbar = () => {
  const { user, logoutUser } = use(AuthContext);

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/games">Games</NavLink>
      </li>
      <li>
        <NavLink to="/myProfile">My Profile</NavLink>
      </li>
    </>
  );

  const handleLogout = () => {
    logoutUser()
      .then(() => {
        // console.log("logged out successfully");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar px-[10px] lg:px-0 max-w-[1440px] mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost lg:hidden px-2"
            >
              <svg
                aria-label="Menu"
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl p-0">GameHub</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>

        <div className="navbar-end">
          {user ? (
            <div className="flex items-center space-x-3">
              <Link to="/myProfile">
                <img
                  className="border-2 border-gray-400 rounded-full h-[45px] w-[45px]"
                  src={
                    user.photoURL ||
                    "https://img.icons8.com/?size=100&id=13042&format=png&color=000000"
                  }
                  alt=""
                />
              </Link>
              <button onClick={handleLogout} className="btn">
                Logout
              </button>
            </div>
          ) : (
            <div className="space-x-3">
              <Link to="/register" className="btn">
                Register
              </Link>
              <Link to="/login" className="btn">
                Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
