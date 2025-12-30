import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [flights, setFlights] = useState([]);
  const [editingId, setEditingId] = useState(null); // Pata karne ke liye ki hum edit kar rahe hain ya add
  
  const [formData, setFormData] = useState({
    flightNumber: '',
    fromCode: '',
    toCode: '',
    aircraftModel: 'Boeing 737',
    date: ''
  });

  // 1. Page load hote hi Flights fetch karo (READ)
  const fetchFlights = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/flights');
      setFlights(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 2. Handle Create & Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // UPDATE MODE
        await axios.put(`http://localhost:5000/api/flight/${editingId}`, formData);
        alert('✅ Flight Updated!');
      } else {
        // CREATE MODE
        await axios.post('http://localhost:5000/api/add-flight', formData);
        alert('✅ Flight Created!');
      }
      
      setFormData({ flightNumber: '', fromCode: '', toCode: '', aircraftModel: 'Boeing 737', date: '' });
      setEditingId(null);
      fetchFlights(); // List refresh karo
    } catch (err) {
      alert('❌ Error: Check Airport Codes or Server');
    }
  };

  // 3. Handle Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this flight?")) {
      try {
        await axios.delete(`http://localhost:5000/api/flight/${id}`);
        fetchFlights(); // List refresh karo
        alert('🗑️ Flight Deleted');
      } catch (err) { console.error(err); }
    }
  };

  // 4. Handle Edit Click (Fill form with data)
  const handleEdit = (flight) => {
    setEditingId(flight._id);
    setFormData({
      flightNumber: flight.flightNumber,
      fromCode: flight.departureAirport?.airportCode,
      toCode: flight.arrivalAirport?.airportCode,
      aircraftModel: 'Boeing 737', // Default rakh rahe hain simplicity ke liye
      date: new Date(flight.departureDateTime).toISOString().slice(0, 16) // Date format fix for input
    });
    window.scrollTo(0,0); // Form ke paas scroll karo
  };

  return (
    <div className="animate-fade-in-up">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-gray-800">Admin Operations</h2>
        <p className="text-gray-500">Full CRUD Management for Flights.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- FORM SECTION (CREATE / UPDATE) --- */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 sticky top-24">
            <div className={`p-4 ${editingId ? 'bg-yellow-500' : 'bg-gray-800'}`}>
              <h3 className="text-white font-bold flex items-center gap-2">
                {editingId ? '✏️ Edit Flight' : '✈️ Add New Flight'}
              </h3>
            </div>
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Flight Number</label>
                  <input name="flightNumber" value={formData.flightNumber} onChange={handleChange} placeholder="e.g. 6E-202" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                {!editingId && ( // Edit karte waqt Route change mat karne do (Simplicity ke liye)
                  <div className="grid grid-cols-2 gap-4">
                    <input name="fromCode" value={formData.fromCode} onChange={handleChange} placeholder="From (DEL)" required className="w-full px-4 py-2 border rounded-lg uppercase" />
                    <input name="toCode" value={formData.toCode} onChange={handleChange} placeholder="To (BOM)" required className="w-full px-4 py-2 border rounded-lg uppercase" />
                  </div>
                )}
                <input type="datetime-local" name="date" value={formData.date} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg" />
                
                <div className="flex gap-2">
                  <button type="submit" className={`flex-1 text-white font-bold py-3 rounded-lg shadow-lg ${editingId ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-gray-800 hover:bg-gray-900'}`}>
                    {editingId ? 'Update Flight' : 'Create Flight'}
                  </button>
                  {editingId && (
                    <button type="button" onClick={() => {setEditingId(null); setFormData({ flightNumber: '', fromCode: '', toCode: '', aircraftModel: 'Boeing 737', date: '' });}} className="px-4 py-3 bg-gray-300 rounded-lg font-bold hover:bg-gray-400">
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* --- LIST SECTION (READ / DELETE) --- */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-blue-700 p-4 text-white font-bold">
              Scheduled Flights ({flights.length})
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="p-4">Flight</th>
                    <th className="p-4">Route</th>
                    <th className="p-4">Date & Time</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {flights.map(flight => (
                    <tr key={flight._id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-gray-800">{flight.flightNumber}</td>
                      <td className="p-4">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold mr-1">{flight.departureAirport?.airportCode}</span>
                        ➝ 
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold ml-1">{flight.arrivalAirport?.airportCode}</span>
                      </td>
                      <td className="p-4 text-sm text-gray-600">
                        {new Date(flight.departureDateTime).toLocaleString()}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button onClick={() => handleEdit(flight)} className="p-2 bg-yellow-100 text-yellow-600 rounded-lg hover:bg-yellow-200" title="Edit">
                            ✏️
                          </button>
                          <button onClick={() => handleDelete(flight._id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200" title="Delete">
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {flights.length === 0 && (
                    <tr>
                      <td colSpan="4" className="p-8 text-center text-gray-400">No flights found. Add one from the left panel.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;