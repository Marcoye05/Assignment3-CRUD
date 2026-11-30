// Controller handling splash page and CRUD operations for StudySpot documents
const StudySpot = require('../models/StudySpot');

// Render splash / home page
exports.getHome = (req, res) => {
  res.render('index', { title: 'Campus Study Spot Directory' });
};

// Read all study spots for the public directory page (with optional noise filter)
exports.getAllSpots = async (req, res) => {
  try {
    const filter = {};
    if (req.query.noise && req.query.noise !== 'All') {
      filter.noiseLevel = req.query.noise;
    }

    const spots = await StudySpot.find(filter).sort({ createdAt: -1 });
    res.render('directory', {
      title: 'Study Spot Directory',
      spots,
      selectedNoise: req.query.noise || 'All'
    });
  } catch (error) {
    res.status(500).send('Error loading study spots: ' + error.message);
  }
};

// Render form to create a new study spot
exports.getNewSpotForm = (req, res) => {
  res.render('new', { title: 'Add a Study Spot' });
};

// Create a new study spot in MongoDB
exports.createSpot = async (req, res) => {
  try {
    await StudySpot.create({
      name: req.body.name,
      building: req.body.building,
      floorOrRoom: req.body.floorOrRoom,
      noiseLevel: req.body.noiseLevel,
      hasOutlets: req.body.hasOutlets === 'on',
      seatingCapacity: Number(req.body.seatingCapacity) || 20,
      notes: req.body.notes
    });
    res.redirect('/spots');
  } catch (error) {
    res.status(400).send('Error creating study spot: ' + error.message);
  }
};

// Render form to edit an existing study spot
exports.getEditSpotForm = async (req, res) => {
  try {
    const spot = await StudySpot.findById(req.params.id);
    if (!spot) {
      return res.status(404).send('Study spot not found');
    }
    res.render('edit', { title: 'Edit Study Spot', spot });
  } catch (error) {
    res.status(400).send('Invalid study spot ID');
  }
};

// Update an existing study spot in MongoDB
exports.updateSpot = async (req, res) => {
  try {
    await StudySpot.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        building: req.body.building,
        floorOrRoom: req.body.floorOrRoom,
        noiseLevel: req.body.noiseLevel,
        hasOutlets: req.body.hasOutlets === 'on',
        seatingCapacity: Number(req.body.seatingCapacity) || 20,
        notes: req.body.notes
      },
      { runValidators: true }
    );
    res.redirect('/spots');
  } catch (error) {
    res.status(400).send('Error updating study spot: ' + error.message);
  }
};

// Delete a study spot after user confirmation
exports.deleteSpot = async (req, res) => {
  try {
    await StudySpot.findByIdAndDelete(req.params.id);
    res.redirect('/spots');
  } catch (error) {
    res.status(400).send('Error deleting study spot: ' + error.message);
  }
};