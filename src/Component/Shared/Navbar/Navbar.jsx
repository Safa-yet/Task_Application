import { useState } from "react";

import { FaBars, FaTimes, FaUserCircle } from "react-icons/fa";
import { Button } from "@heroui/react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Temporary Data
  const isAuthenticated = true;

  const user = {
    name: "Safayet",
    role: "User",
  };

  const navLinks = [
    {
      name: "Home",
      path: "/",
    },
    {
        name : "Post",
        path: "/post"
    }
  ];

  return (
    <header className="border-b bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        {/* Logo */}

        <Link
          to="/"
          className="text-2xl font-bold text-primary"
        >
          RoleAuth
        </Link>

        {/* Desktop Menu */}

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-primary"
                  : "text-gray-600 transition hover:text-primary"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right */}

        <div className="hidden items-center gap-3 md:flex">
          {!isAuthenticated ? (
            <>
              <Button
                as={Link}
                to="/signin"
                variant="light"
              >
                Sign In
              </Button>

              <Button
                as={Link}
                to="/signup"
                color="primary"
              >
                Sign Up
              </Button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <FaUserCircle className="text-2xl text-primary" />

                <div className="leading-tight">
                  <p className="text-sm text-gray-500">
                    Welcome
                  </p>

                  <p className="font-semibold">
                    {user.name}
                  </p>
                </div>
              </div>

              <Button color="danger">
                Logout
              </Button>
            </>
          )}
        </div>

        {/* Mobile Button */}

        <button
          className="text-2xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="space-y-4 border-t bg-white px-5 py-5 md:hidden">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "block font-semibold text-primary"
                  : "block text-gray-700"
              }
            >
              {item.name}
            </NavLink>
          ))}

          <div className="border-t pt-4">
            {!isAuthenticated ? (
              <div className="flex flex-col gap-3">
                <Button
                  as={Link}
                  to="/signin"
                  variant="flat"
                  onPress={() => setMenuOpen(false)}
                >
                  Sign In
                </Button>

                <Button
                  as={Link}
                  to="/signup"
                  color="primary"
                  onPress={() => setMenuOpen(false)}
                >
                  Sign Up
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <FaUserCircle className="text-3xl text-primary" />

                  <div>
                    <p className="text-sm text-gray-500">
                      Welcome
                    </p>

                    <p className="font-semibold">
                      {user.name}
                    </p>
                  </div>
                </div>

                <Button
                  color="danger"
                  className="w-full"
                >
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;