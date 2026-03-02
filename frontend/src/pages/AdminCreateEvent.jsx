import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function AdminCreateEvent() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    location: "",
    date: "",
    price: "",
    total_seats: "",
  });

  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    try {
      setLoading(true);

      await API.post("/events", {
        ...form,
        price: Number(form.price),
        total_seats: Number(form.total_seats),
      });

      alert("Event created successfully!");

      setForm({
        name: "",
        description: "",
        location: "",
        date: "",
        price: "",
        total_seats: "",
      });
    } catch {
      alert("Only admin can create events");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      {/* Main Wrapper */}
      <div className="min-h-screen pt-16 overflow-y-auto bg-gray-100">
        <div className="max-w-4xl px-6 mx-auto">
          <div className="p-10 bg-white shadow-lg rounded-2xl">
            <h1 className="text-3xl font-bold text-gray-800">
              Create New Event
            </h1>
            <p className="mt-2 mb-8 text-gray-500">
              Fill in the details below to publish a new event.
            </p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Event Name */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-600">
                  Event Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter event name"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-600">
                  Location
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  placeholder="Enter location"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Date */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-600">
                  Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-600">
                  Ticket Price (₹)
                </label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="Enter price"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Total Seats */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-600">
                  Total Seats
                </label>
                <input
                  type="number"
                  value={form.total_seats}
                  onChange={(e) =>
                    setForm({ ...form, total_seats: e.target.value })
                  }
                  placeholder="Enter total seats"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block mb-2 text-sm font-medium text-gray-600">
                  Description
                </label>
                <textarea
                  rows="5"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Write event description..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Button */}
            <div className="flex justify-end mt-10">
              <button
                onClick={handleCreate}
                disabled={loading}
                className="px-8 py-3 font-semibold text-white transition bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Creating..." : "Create Event"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
