import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelingId, setCancelingId] = useState(null);

  useEffect(() => {
    API.get("/reports/my-bookings")
      .then((res) => setBookings(res.data))
      .catch(() => alert("Error fetching bookings"))
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?",
    );

    if (!confirmCancel) return;

    try {
      setCancelingId(id);

      await API.post(`/bookings/cancel/${id}`);

      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: "cancelled" } : b)),
      );
    } catch {
      alert("Error cancelling booking");
    } finally {
      setCancelingId(null);
    }
  };

  const getStatusStyles = (status) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "bg-green-100 text-green-700 border border-green-200";
      case "cancelled":
        return "bg-red-100 text-red-700 border border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border border-gray-200";
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-4xl mx-auto">
          <h1 className="mb-8 text-3xl font-bold text-gray-800"></h1>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-green-500 rounded-full border-t-transparent animate-spin"></div>
            </div>
          ) : bookings.length === 0 ? (
            <div className="p-12 text-center bg-white shadow-md rounded-xl">
              <p className="text-lg font-medium text-gray-600">
                No bookings yet 🎟️
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {bookings.map((b) => {
                const isCancelled = b.status.toLowerCase() === "cancelled";
                return (
                  <div
                    key={b.id}
                    className={`p-6 transition-all duration-300 bg-white shadow-sm rounded-xl border ${
                      isCancelled
                        ? "opacity-70 border-red-100"
                        : "hover:shadow-lg border-gray-100"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">Event ID</p>
                        <p className="font-semibold text-gray-800">
                          {b.event_id}
                        </p>
                      </div>

                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusStyles(
                          b.status,
                        )}`}
                      >
                        {b.status}
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="text-sm text-gray-500">Seat</p>
                      <p className="font-medium text-gray-700">
                        {b.seat_number}
                      </p>
                    </div>

                    <button
                      onClick={() => handleCancel(b.id)}
                      disabled={isCancelled || cancelingId === b.id}
                      className={`px-4 py-2 mt-6 text-sm font-medium text-white rounded-lg transition-all duration-200 ${
                        isCancelled
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-red-500 hover:bg-red-600 active:scale-95"
                      }`}
                    >
                      {isCancelled
                        ? "Cancelled"
                        : cancelingId === b.id
                          ? "Cancelling..."
                          : "Cancel Booking"}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
