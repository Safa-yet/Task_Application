import { Link } from "react-router";
import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-slate-900 bg-slate-950 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              TaskApp
            </h2>
            <p className="mt-3 text-slate-500 text-sm leading-relaxed">
              A secure Role-Based Access Control application showcasing multi-tier authentication (User, Manager, Admin) using Node.js, React, Express, MongoDB, and JWT.
            </p>

            <div className="flex items-center gap-4 mt-5">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="text-lg hover:text-white transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-lg hover:text-white transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-lg hover:text-white transition"
              >
                <FaFacebook />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-white text-base mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm">
              <Link
                to="/"
                className="hover:text-white transition"
              >
                Home
              </Link>

              <Link
                to="/posting"
                className="hover:text-white transition"
              >
                Posting Page
              </Link>

              <Link
                to="/auth/signin"
                className="hover:text-white transition"
              >
                Login
              </Link>

              <Link
                to="/auth/signup"
                className="hover:text-white transition"
              >
                Signup
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white text-base mb-4">
              Contact Info
            </h3>

            <div className="space-y-3 text-sm text-slate-500">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-indigo-400" />
                <span className="text-slate-400">support@taskapp.com</span>
              </div>

              <p className="leading-relaxed">
                Need help with authentication, role management, or post creation? Contact our support team.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 mt-10 pt-6 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} TaskApp. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;