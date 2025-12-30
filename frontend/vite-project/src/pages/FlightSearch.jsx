import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FlightSearch = () => {
  const [flights, setFlights] = useState([]);
  const [bookingForm, setBookingForm] = useState(null);

  useEffect(() => {
    // Backend se flights fetch karna
    axios.get('http://localhost:5000/api/flights')
      .then(res => setFlights(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleBook = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      firstName: formData.get('firstName'),
      email: formData.get('email'),
      passport: formData.get('passport'),
      flightID: bookingForm,
      seat: '12A', // Demo seat assignment
      fare: 500
    };

    axios.post('http://localhost:5000/api/book', data)
      .then(() => {
        alert('🎉 Booking Confirmed Successfully!');
        setBookingForm(null);
      });
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          Explore Flights
        </h2>
        <p className="text-gray-500 mt-2">Find the best deals for your next journey</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {flights.map(flight => (
          <div key={flight._id} className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden transform hover:-translate-y-1">
            
            {/* Header with Flight Number */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-4 flex justify-between items-center text-white">
              <div>
                <p className="text-xs opacity-75 uppercase tracking-wider">Flight No</p>
                <p className="font-bold text-lg">{flight.flightNumber}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold">
                NON-STOP
              </div>
            </div>

            {/* Route Info */}
            <div className="p-6">
              <div className="flex justify-between items-center mb-6 text-gray-700">
                <div className="text-center">
                  <h3 className="text-3xl font-bold">{flight.departureAirport?.airportCode || 'DEL'}</h3>
                  <p className="text-xs text-gray-400 mt-1">Departure</p>
                </div>
                <div className="flex-1 flex flex-col items-center px-4">
                  <span className="text-gray-300 text-sm mb-1">✈️</span>
                  <div className="w-full h-[1px] bg-gray-300"></div>
                  <p className="text-xs text-gray-400 mt-1">Direct</p>
                </div>
                <div className="text-center">
                  <h3 className="text-3xl font-bold">{flight.arrivalAirport?.airportCode || 'BOM'}</h3>
                  <p className="text-xs text-gray-400 mt-1">Arrival</p>
                </div>
              </div>
              
              <div className="flex justify-between items-center text-sm text-gray-500 mb-6 bg-gray-50 p-3 rounded-lg">
                <span>📅 {new Date(flight.departureDateTime).toLocaleDateString()}</span>
                <span>⏰ {new Date(flight.departureDateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
              </div>

              {/* Book Button */}
              <button 
                onClick={() => setBookingForm(bookingForm === flight._id ? null : flight._id)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md transition-colors"
              >
                {bookingForm === flight._id ? 'Close' : 'Book Ticket'}
              </button>

              {/* Booking Form (Collapsible) */}
              {bookingForm === flight._id && (
                <div className="mt-4 pt-4 border-t border-dashed border-gray-200 animate-slide-down">
                  <form onSubmit={handleBook} className="space-y-3">
                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase">Passenger Details</label>
                      <input name="firstName" placeholder="Full Name" required className="w-full mt-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                    </div>
                    <input name="email" type="email" placeholder="Email Address" required className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                    <input name="passport" placeholder="Passport Number" required className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                    
                    <button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-lg shadow-sm text-sm transition-colors mt-2">
                      Confirm & Pay $500
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlightSearch;