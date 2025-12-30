const mongoose = require('mongoose');
const { Airport, Flight, Aircraft, Passenger, Booking } = require('./models/Schemas');

// --- 🔴 WAHI SAME CLOUD LINK YAHAN BHI PASTE KARO ---
const mongoURI = "mongodb+srv://siddhantshukla2909_db_user:MWQr2QQUfSpczN9o@cluster0.5psyeho.mongodb.net/?appName=Cluster0";

mongoose.connect(mongoURI)
  .then(() => console.log('✅ Connected to Cloud for Seeding'))
  .catch(err => console.log(err));

const seedData = async () => {
  try {
    // Purana data clear karein
    await Airport.deleteMany({});
    await Flight.deleteMany({});
    await Aircraft.deleteMany({});
    await Booking.deleteMany({});
    await Passenger.deleteMany({});
    
    // Airports
    const del = await Airport.create({ airportCode: 'DEL', airportName: 'Indira Gandhi Intl', city: 'Delhi', country: 'India' });
    const bom = await Airport.create({ airportCode: 'BOM', airportName: 'Chhatrapati Shivaji', city: 'Mumbai', country: 'India' });
    
    // Aircraft
    const plane1 = await Aircraft.create({ model: 'Boeing 737', manufacturer: 'Boeing', capacity: 180 });

    // Flights
    await Flight.create([
      {
        flightNumber: 'AI-202',
        departureAirport: del._id,
        arrivalAirport: bom._id,
        departureDateTime: new Date('2025-02-10T10:00:00'),
        arrivalDateTime: new Date('2025-02-10T12:00:00'),
        aircraftID: plane1._id
      }
    ]);

    console.log('🎉 Cloud Database Seeded Successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();