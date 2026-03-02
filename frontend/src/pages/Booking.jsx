import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import SeatGrid from "../components/SeatGrid";

export default function Booking() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(false);

  const bookSeat = async () => {
    if (!seats.length) {
      alert("Select at least one seat");
      return;
    }

    try {
      setLoading(true);

      await API.post("/bookings", {
        event_id: eventId,
        seat_number: seats,
      });

      alert("Seats booked successfully!");
      setSeats([]);
      navigate("/history");
    } catch (err) {
      alert(err.response?.data?.detail || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen pt-12 bg-gray-100">
        
        {/* Seat Section */}
        <div className="mt-8">
          <SeatGrid eventId={eventId} onSelect={setSeats} />
        </div>

        {/* Bottom Booking Bar */}
        <div className="fixed bottom-0 left-0 w-full px-6 py-4 bg-white border-t shadow-lg">
          <div className="flex items-center justify-between max-w-6xl mx-auto">

            <div>
              <p className="text-sm text-gray-500">Selected Seats</p>
              <p className="font-semibold text-gray-800">
                {seats.length ? seats.join(", ") : "None"}
              </p>
            </div>

            <button
              onClick={bookSeat}
              disabled={loading}
              className="px-8 py-3 font-semibold text-white transition bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? "Processing..." : "Confirm Booking"}
            </button>
          </div>
        </div>

      </div>
    </>
  );
}