import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const decoded = jwtDecode(token);
      setRole(decoded.role);
    } catch {
      localStorage.removeItem("token");
      navigate("/");
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const linkStyle = (path) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      location.pathname === path
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b shadow-md bg-white/80 backdrop-blur-md">
      <div className="flex items-center justify-between h-16 px-6 mx-auto max-w-7xl">
        
        {/* Logo / Brand */}
        <div
          onClick={() => navigate("/events")}
          className="text-xl font-bold text-blue-600 cursor-pointer"
        >
          Eventify
        </div>

        {/* Links */}
        <div className="flex items-center space-x-4">
          <Link to="/events" className={linkStyle("/events")}>
            Events
          </Link>

          <Link to="/history" className={linkStyle("/history")}>
            My Bookings
          </Link>
          
          {role === "admin" && (
            <Link to="/admin" className={linkStyle("/admin")}>
              Create Event
            </Link>
          )}
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="px-4 py-2 text-sm text-white transition bg-red-500 rounded-lg shadow-sm hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}