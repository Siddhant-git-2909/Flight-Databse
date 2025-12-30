import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import FlightSearch from './pages/FlightSearch';
import AdminDashboard from './pages/AdminDashboard';
import MyBookings from './pages/MyBookings';

// Helper Component for Nav Links with Hover Effect
const NavLink = ({ to, children, active }) => (
  <Link 
    to={to} 
    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
      active 
        ? 'bg-white text-blue-700 shadow-md transform scale-105' 
        : 'text-white/90 hover:bg-white/20 hover:text-white'
    }`}
  >
    {children}
  </Link>
);

function AppContent() {
  const location = useLocation(); // To highlight active link

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      
      {/* --- SUPER SEXY NAVBAR --- */}
      <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 shadow-lg border-b border-white/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo Area */}
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/10">
                <span className="text-2xl">✈️</span>
              </div>
              <div>
                <Link to="/" className="text-2xl font-black text-white tracking-tight">
                  SkyHigh<span className="text-blue-300 font-light">FMS</span>
                </Link>
                <p className="text-[10px] text-blue-200 uppercase tracking-widest font-semibold">Premium Travel</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2 bg-black/10 p-1 rounded-xl backdrop-blur-sm border border-white/5">
              <NavLink to="/" active={location.pathname === '/'}>
                Book Flight
              </NavLink>
              <NavLink to="/my-bookings" active={location.pathname === '/my-bookings'}>
                My Bookings
              </NavLink>
              <NavLink to="/admin" active={location.pathname === '/admin'}>
                Admin Panel
              </NavLink>
            </div>

            {/* Mobile Menu Button (Icon Only) */}
            <div className="md:hidden">
              <button className="text-white p-2">☰</button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-grow container mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <div className="animate-fade-in-up">
          <Routes>
            <Route path="/" element={<FlightSearch />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </div>
      </main>

      {/* --- STYLISH FOOTER --- */}
      <footer className="bg-gray-900 text-gray-400 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            
            <div className="text-center md:text-left">
              <p className="text-white font-bold text-lg">SkyHigh Airlines</p>
              <p className="text-xs mt-1">© 2025 Flight Management System. All rights reserved.</p>
            </div>

            <div className="flex gap-6 text-sm font-medium">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;