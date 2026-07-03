import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useAuth } from "../../auth/hooks/useAuth";
import { authClient } from "../../auth/client";
import { Link, useNavigate } from "react-router";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await authClient.signOut();
    navigate("/auth/signin");
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case "Admin":
        return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      case "Manager":
        return "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20";
      default:
        return "bg-blue-500/10 text-blue-400 border border-blue-500/20";
    }
  };

  return (
    <nav className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 text-white px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent tracking-wider hover:opacity-90 transition-all">
          TaskApp
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/" className="text-slate-300 hover:text-white font-medium transition-all duration-200">
            Home
          </Link>

          {user && (user.role === "Manager" || user.role === "Admin") && (
            <Link to="/posting" className="text-slate-300 hover:text-white font-medium transition-all duration-200">
              Posting
            </Link>
          )}

          {user && user.role === "Admin" && (
            <Link to="/dashboard" className="text-slate-300 hover:text-white font-medium transition-all duration-200">
              Admin Panel
            </Link>
          )}

          {!user ? (
            <div className="flex gap-4 items-center">
              <Link to="/auth/signin" className="text-slate-300 hover:text-white font-medium transition-all duration-200">
                Login
              </Link>
              <Link to="/auth/signup" className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 shadow-md shadow-indigo-600/10">
                Signup
              </Link>
            </div>
          ) : (
            <div className="flex gap-4 items-center pl-4 border-l border-slate-800">
              <div className="flex flex-col items-end">
                <span className="text-sm font-semibold text-slate-100">{user.name}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${getRoleBadge(user.role)}`}>
                  {user.role}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="bg-slate-800 hover:bg-red-500/20 hover:text-red-200 border border-slate-700 hover:border-red-500/30 px-3 py-1.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Mobile Button */}
        <div className="md:hidden text-xl cursor-pointer p-2 hover:bg-slate-800 rounded-lg transition-all" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 flex flex-col gap-4 p-6 md:hidden shadow-2xl animate-in fade-in slide-in-from-top-5 duration-200">
          <Link to="/" onClick={() => setOpen(false)} className="text-slate-300 hover:text-white font-medium text-lg">
            Home
          </Link>

          {user && (user.role === "Manager" || user.role === "Admin") && (
            <Link to="/posting" onClick={() => setOpen(false)} className="text-slate-300 hover:text-white font-medium text-lg">
              Posting
            </Link>
          )}

          {user && user.role === "Admin" && (
            <Link to="/dashboard" onClick={() => setOpen(false)} className="text-slate-300 hover:text-white font-medium text-lg">
              Admin Panel
            </Link>
          )}

          {!user ? (
            <div className="flex flex-col gap-3 pt-4 border-t border-slate-800">
              <Link to="/auth/signin" onClick={() => setOpen(false)} className="text-center text-slate-300 hover:text-white font-medium py-2">
                Login
              </Link>
              <Link to="/auth/signup" onClick={() => setOpen(false)} className="text-center bg-indigo-600 hover:bg-indigo-700 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md">
                Signup
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-4 pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-100">{user.name}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${getRoleBadge(user.role)}`}>
                  {user.role}
                </span>
              </div>

              <button
                onClick={() => {
                  setOpen(false);
                  handleLogout();
                }}
                className="w-full bg-red-500/10 border border-red-500/20 text-red-200 py-2 rounded-xl text-sm font-semibold hover:bg-red-500 hover:text-white transition-all duration-200 cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;