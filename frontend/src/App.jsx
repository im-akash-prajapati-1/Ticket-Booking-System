import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import Booking from "./pages/Booking";
import BookingHistory from "./pages/BookingHistory";
import AdminCreateEvent from "./pages/AdminCreateEvent";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/events" element={<ProtectedRoute><Events /></ProtectedRoute>} />
        <Route path="/booking/:eventId" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute><BookingHistory /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><AdminCreateEvent /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;