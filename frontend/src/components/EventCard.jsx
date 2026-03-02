import { useNavigate } from "react-router-dom";

export default function EventCard({ event }) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-between p-6 transition-all duration-300 bg-white border border-gray-200 shadow-sm rounded-2xl hover:shadow-xl hover:-translate-y-1">
      {/* Top Content */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800">{event.name}</h2>
        <p className="mt-1 text-gray-500"> {event.location}</p>
        <p className="mt-2 text-sm text-gray-400">
          {new Date(event.date).toLocaleString()}
        </p>
      </div>

      {/* Bottom Section */}
      <div className="flex items-center justify-between mt-6">
        <span className="text-lg font-bold text-blue-600">₹ {event.price}</span>
        <button
          onClick={() => navigate(`/booking/${event.id}`)}
          className="px-5 py-2 font-medium text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
