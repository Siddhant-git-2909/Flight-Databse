import React, { useState } from 'react';
import axios from 'axios';

const MyBookings = () => {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const fetchBookings = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Backend se passenger ki bookings lana
      const res = await axios.get(`http://localhost:5000/api/passenger/${email}/bookings`);
      setBookings(res.data);
    } catch (err) {
      setBookings([]);
    } finally {
      setLoading(false);
      setSearched(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">My Bookings</h2>
        <p className="text-gray-500 mb-6">Enter your email to retrieve your past tickets.</p>
        
        <form onSubmit={fetchBookings} className="flex gap-4">
          <input 
            type="email" 
            placeholder="name@example.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
          <button type="submit" disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition-transform active:scale-95 disabled:opacity-50">
            {loading ? 'Searching...' : 'Find Ticket'}
          </button>
        </form>
      </div>

      <div className="space-y-4">
        {searched && bookings.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            No bookings found for this email.
          </div>
        )}

        {bookings.map((booking) => (
          <div key={booking._id} className="bg-white rounded-xl shadow-md border-l-4 border-blue-500 p-6 flex justify-between items-center hover:shadow-lg transition-shadow">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase">
                  {booking.flightID?.flightNumber || 'FLIGHT'}
                </span>
                <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {booking.status}
                </span>
              </div>
              <h4 className="text-lg font-bold text-gray-800">Booking ID: <span className="font-mono text-gray-500 text-base">#{booking._id.slice(-6)}</span></h4>
              <p className="text-sm text-gray-500 mt-1">
                Seat: <span className="font-bold text-gray-700">{booking.seatNumber}</span> • Fare: <span className="font-bold text-gray-700">${booking.fare}</span>
              </p>
            </div>
            
            <div className="text-right">
              <p className="text-sm text-gray-400">Date</p>
              <p className="font-medium text-gray-700">{new Date(booking.bookingDate).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;