const router = require('express').Router();
const { getTrips, saveTrip, deleteTrip } = require('../controllers/trip.controller');
const protect = require('../middleware/auth.middleware');

router.use(protect);
router.get('/', getTrips);
router.post('/', saveTrip);
router.delete('/:id', deleteTrip);

module.exports = router;
