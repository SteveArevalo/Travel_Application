const Trip = require('../models/travlr'); // Your Mongoose model

// GET /api/trips - Get all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find().exec();
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch trips', error: err.message });
  }
};

// GET /api/trips/:tripCode - Get trip by code
const tripsFindByCode = async (req, res) => {
  try {
    const trip = await Trip.findOne({ code: req.params.tripCode }).exec();
    if (!trip) return res.status(404).json({ message: 'Trip not found' });
    res.status(200).json(trip);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving trip', error: err.message });
  }
};

// POST /api/trips - Add new trip
const tripsAddTrip = async (req, res) => {
  try {
    const newTrip = new Trip(req.body);
    const savedTrip = await newTrip.save();
    res.status(201).json(savedTrip);
  } catch (err) {
    res.status(400).json({ message: 'Failed to add trip', error: err.message });
  }
};

// PUT /api/trips/:tripCode - Update existing trip
const tripsUpdateTrip = async (req, res) => {
  try {
    const updatedTrip = await Trip.findOneAndUpdate(
      { code: req.params.tripCode },
      req.body,
      { new: true } // return updated doc
    ).exec();

    if (!updatedTrip) return res.status(404).json({ message: 'Trip not found' });

    res.status(200).json(updatedTrip);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update trip', error: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip
};
