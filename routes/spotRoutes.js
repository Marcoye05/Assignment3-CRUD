// Express router mapping HTTP endpoints to spotController actions
const express = require('express');
const router = express.Router();
const spotController = require('../controllers/spotController');

router.get('/', spotController.getHome);
router.get('/spots', spotController.getAllSpots);
router.get('/spots/new', spotController.getNewSpotForm);
router.post('/spots', spotController.createSpot);
router.get('/spots/:id/edit', spotController.getEditSpotForm);
router.put('/spots/:id', spotController.updateSpot);
router.delete('/spots/:id', spotController.deleteSpot);

module.exports = router;