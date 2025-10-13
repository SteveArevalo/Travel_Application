const express = require("express");
const router = express.Router();
const tripsController = require("../controllers/trips");

// /api/trips route
router
  .route("/trips")
  .get(tripsController.tripsList)       // Get all trips
  .post(tripsController.tripsAddTrip)   // Add a new trip
  .put(tripsController.tripsUpdateTrip); // Update a trip (make sure function exists in trips.js)

// /api/trips/:tripCode route
router
  .route("/trips/:tripCode")
  .put(tripsController.tripsFindByCode); // Get trip by code

module.exports = router;
