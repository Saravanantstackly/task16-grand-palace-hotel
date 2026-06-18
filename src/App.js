import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useContext } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Rooms from "./pages/Rooms";
import RoomDetails from "./pages/RoomDetails";
import Bookings from "./pages/Bookings";
import Services from "./pages/Services";
import Restaurant from "./pages/Restaurant";
import Spa from "./pages/Spa";
import Pool from "./pages/Pool";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import Reviews from "./pages/Reviews";

import ThemeProvider, { ThemeContext } from "./context/ThemeContext";
import Guests from "./pages/Guests";
import Staff from "./pages/Staff";

import "./App.css";

function AppContent() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div className={darkMode ? "dark" : "light"}>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/rooms" element={<Rooms />} />

          <Route
            path="/room/:id"
            element={<RoomDetails />}
          />

          <Route
            path="/bookings"
            element={<Bookings />}
          />

          <Route
            path="/reviews"
            element={<Reviews />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/services"
            element={<Services />}
          >
            <Route
              path="restaurant"
              element={<Restaurant />}
            />

            <Route
              path="spa"
              element={<Spa />}
            />

            <Route
              path="pool"
              element={<Pool />}
            />
          </Route>

         <Route
         path="/guests"
         element={<Guests />}
         />

         <Route
         path="/staff"
         element={<Staff />}
         />

        </Routes>

        <Footer />
      </BrowserRouter>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;