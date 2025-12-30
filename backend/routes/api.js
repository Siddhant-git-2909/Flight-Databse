const express = require('express');
const router = express.Router();
const { Flight, Booking, Passenger, Airport, Aircraft } = require('../models/Schemas');

// --- 1. GET ALL FLIGHTS ---
router.get('/flights', async (req, res) => {
  try {
    const flights = await Flight.find()
      .populate('departureAirport')
      .populate('arrivalAirport')
      .populate('aircraftID');
    res.json(flights);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- 2. SMART ADD FLIGHT (AUTO-CREATE AIRPORTS) ---
router.post('/add-flight', async (req, res) => {
  try {
    // Frontend se data aa raha hai (toUpperCase ensure karega code capital rahe)
    let { flightNumber, fromCode, toCode, aircraftModel, date } = req.body;
    fromCode = fromCode.toUpperCase();
    toCode = toCode.toUpperCase();

    // --- STEP A: Departure Airport Dhoondo ya Banao ---
    let depAirport = await Airport.findOne({ airportCode: fromCode });
    if (!depAirport) {
      // Agar nahi mila, to naya bana do
      depAirport = await Airport.create({
        airportCode: fromCode,
        airportName: `${fromCode} International Airport`, // Fake name generate kar rahe hain
        city: fromCode, // City ka naam bhi Code hi rakh diya (User baad mein edit kar sakta hai)
        country: 'International'
      });
      console.log(`🆕 New Airport Created: ${fromCode}`);
    }

    // --- STEP B: Arrival Airport Dhoondo ya Banao ---
    let arrAirport = await Airport.findOne({ airportCode: toCode });
    if (!arrAirport) {
      arrAirport = await Airport.create({
        airportCode: toCode,
        airportName: `${toCode} International Airport`,
        city: toCode,
        country: 'International'
      });
      console.log(`🆕 New Airport Created: ${toCode}`);
    }

    // --- STEP C: Aircraft Dhoondo ya Banao ---
    let aircraft = await Aircraft.findOne({ model: aircraftModel });
    if (!aircraft) {
      // Agar aircraft model database mein nahi hai, to naya bana do
      aircraft = await Aircraft.create({
        model: aircraftModel,
        manufacturer: 'Unknown', // Default value
        capacity: 180            // Default capacity
      });
      console.log(`🆕 New Aircraft Created: ${aircraftModel}`);
    }

    // --- STEP D: Flight Create Karo ---
    const newFlight = new Flight({
      flightNumber,
      departureAirport: depAirport._id,
      arrivalAirport: arrAirport._id,
      aircraftID: aircraft._id,
      departureDateTime: new Date(date),
      arrivalDateTime: new Date(new Date(date).getTime() + 4 * 60 * 60 * 1000) // Auto +4 hours
    });

    await newFlight.save();
    res.status(201).json({ message: "Flight & New Route Added Successfully!" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// --- 3. DELETE FLIGHT ---
router.delete('/flight/:id', async (req, res) => {
  try {
    await Flight.findByIdAndDelete(req.params.id);
    res.json({ message: "Flight Deleted Successfully" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- 4. UPDATE FLIGHT ---
router.put('/flight/:id', async (req, res) => {
  try {
    const { flightNumber, date } = req.body;
    await Flight.findByIdAndUpdate(req.params.id, {
      flightNumber,
      departureDateTime: new Date(date),
      arrivalDateTime: new Date(new Date(date).getTime() + 2 * 60 * 60 * 1000)
    });
    res.json({ message: "Flight Updated Successfully" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- BOOKING ROUTES ---
router.post('/book', async (req, res) => {
  const { firstName, email, passport, flightID, seat, fare } = req.body;
  try {
    let passenger = await Passenger.findOne({ email });
    if (!passenger) {
      passenger = new Passenger({ firstName, email, passportNumber: passport });
      await passenger.save();
    }
    const newBooking = new Booking({ passengerID: passenger._id, flightID, seatNumber: seat, fare, status: 'Confirmed' });
    await newBooking.save();
    res.status(201).json({ message: 'Booking Successful' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/passenger/:email/bookings', async (req, res) => {
  try {
    const passenger = await Passenger.findOne({ email: req.params.email });
    if(!passenger) return res.json([]);
    const bookings = await Booking.find({ passengerID: passenger._id }).populate('flightID');
    res.json(bookings);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;