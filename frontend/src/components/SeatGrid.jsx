import { useState, useEffect } from "react";
import API from "../services/api";

export default function SeatGrid({ eventId, onSelect }) {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);

  const rows = ["A", "B", "C", "D", "E", "F", "G"];
  const seatsPerRow = 16;
  const aisleIndex = 8;

  useEffect(() => {
    if (!eventId) return;

    API.get(`/bookings/event/${eventId}/seats`)
      .then((res) => setBookedSeats(res.data))
      .catch((err) => console.error(err));
  }, [eventId]);

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return;

    let updated;
    if (selectedSeats.includes(seat)) {
      updated = selectedSeats.filter((s) => s !== seat);
    } else {
      updated = [...selectedSeats, seat];
    }

    setSelectedSeats(updated);
    onSelect(updated);
  };

  const renderSeat = (row, number) => {
    const seatLabel = `${row}${number}`;
    const isSelected = selectedSeats.includes(seatLabel);
    const isBooked = bookedSeats.includes(seatLabel);

    return (
      <button
        key={seatLabel}
        onClick={() => toggleSeat(seatLabel)}
        disabled={isBooked}
        className={`w-9 h-9 mx-1 my-1 rounded-md text-xs font-medium transition-all duration-200
          ${
            isBooked
              ? "bg-red-400 cursor-not-allowed"
              : isSelected
              ? "bg-blue-600 text-white scale-105 shadow"
              : "bg-gray-300 hover:bg-gray-400"
          }
        `}
      >
        {number}
      </button>
    );
  };

  return (
    <div className="flex flex-col items-center py-8">
      <div className="flex items-center justify-center w-3/4 mb-6 text-xs tracking-wide text-gray-600 shadow-inner h-9 rounded-b-2xl bg-gradient-to-b from-gray-300 to-gray-200">
        SCREEN THIS SIDE
      </div>

      <div className="w-full overflow-x-auto">
        <div className="px-8 space-y-3 min-w-max">
          {rows.map((row) => (
            <div key={row} className="flex items-center justify-center">
              {/* Row Label */}
              <div className="w-6 mr-4 text-sm font-semibold text-gray-600">
                {row}
              </div>
              {/* Left Block */}
              <div className="flex">
                {Array.from({ length: aisleIndex }, (_, i) =>
                  renderSeat(row, i + 1)
                )}
              </div>
              <div className="w-8"></div>
              {/* Right Block */}
              <div className="flex">
                {Array.from({ length: seatsPerRow - aisleIndex }, (_, i) =>
                  renderSeat(row, i + aisleIndex + 1)
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-8 mt-6 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-300 rounded"></div>
          Available
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-600 rounded"></div>
          Selected
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-400 rounded"></div>
          Booked
        </div>
      </div>
    </div>
  );
}