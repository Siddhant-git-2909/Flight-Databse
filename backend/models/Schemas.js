const mongoose = require('mongoose');

// 1. Airport Schema [cite: 22, 111-118]
const AirportSchema = new mongoose.Schema({
  airportCode: { type: String, required: true, unique: true }, // PK
  airportName: String,
  city: String,
  country: String
});

// 2. Aircraft Schema [cite: 21, 97-98, 107, 119]
const AircraftSchema = new mongoose.Schema({
  model: String,
  manufacturer: String,
  capacity: Number
});

// 3. Flight Schema [cite: 19, 82-90]
// Relationships: Has Departure/Arrival Airport, Assigned to Aircraft
const FlightSchema = new mongoose.Schema({
  flightNumber: { type: String, required: true },
  departureAirport: { type: mongoose.Schema.Types.ObjectId, ref: 'Airport' }, // FK
  arrivalAirport: { type: mongoose.Schema.Types.ObjectId, ref: 'Airport' },   // FK
  departureDateTime: Date,
  arrivalDateTime: Date,
  aircraftID: { type: mongoose.Schema.Types.ObjectId, ref: 'Aircraft' }       // FK
});

// 4. Passenger Schema [cite: 18, 71-81]
const PassengerSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: { type: String, unique: true },
  phoneNumber: String,
  passportNumber: String
});

// 5. Booking Schema [cite: 20, 93-96]
// Relationships: Links Passenger and Flight
const BookingSchema = new mongoose.Schema({
  passengerID: { type: mongoose.Schema.Types.ObjectId, ref: 'Passenger' }, // FK
  flightID: { type: mongoose.Schema.Types.ObjectId, ref: 'Flight' },       // FK
  bookingDate: { type: Date, default: Date.now },
  seatNumber: String,
  fare: Number,
  status: { type: String, enum: ['Confirmed', 'Cancelled'], default: 'Confirmed' }
});

// 6. Crew Schema [cite: 109-116]
const CrewSchema = new mongoose.Schema({
  name: String,
  position: String, // e.g., Pilot, Attendant
  certification: String
});

// 7. Crew Assignment Schema [cite: 100-101]
// This is the relationship entity "Crew_Assignment" in the ER Diagram
const CrewAssignmentSchema = new mongoose.Schema({
  crewID: { type: mongoose.Schema.Types.ObjectId, ref: 'Crew' },     // FK
  flightID: { type: mongoose.Schema.Types.ObjectId, ref: 'Flight' }, // FK
  role: String,
  assignmentDate: Date
});

module.exports = {
  Airport: mongoose.model('Airport', AirportSchema),
  Aircraft: mongoose.model('Aircraft', AircraftSchema),
  Flight: mongoose.model('Flight', FlightSchema),
  Passenger: mongoose.model('Passenger', PassengerSchema),
  Booking: mongoose.model('Booking', BookingSchema),
  Crew: mongoose.model('Crew', CrewSchema),
  CrewAssignment: mongoose.model('CrewAssignment', CrewAssignmentSchema)
};