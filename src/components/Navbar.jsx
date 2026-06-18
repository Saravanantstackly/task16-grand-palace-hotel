import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {

  const { darkMode, toggleTheme } =
    useContext(ThemeContext);

  return (
    <nav className="navbar">

<h2>🏨 Grand Palace Hotel</h2>
      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/rooms">Rooms</Link>

        <Link to="/bookings">Bookings</Link>

        <Link to="/services">Services</Link>

        <Link to="/reviews">Reviews</Link>

        <Link to="/contact">Contact</Link>

        <Link to="/profile">Profile</Link>

        <Link to="/guests">Guests</Link>

        <Link to="/staff">Staff</Link>

        <button
          className="theme-btn"
          onClick={toggleTheme}
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;