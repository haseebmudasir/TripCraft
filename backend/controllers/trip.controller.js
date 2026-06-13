const { pool } = require('../db');

exports.getTrips = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM trips WHERE user_id = $1 ORDER BY created_at DESC',
      [req.userId]
    );
    // Map to match frontend expectations (_id instead of id)
    const trips = result.rows.map((t) => ({ ...t, _id: t.id }));
    res.json(trips);
  } catch (err) {
    console.error('GetTrips error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.saveTrip = async (req, res) => {
  try {
    const { destination, days, interests, pace, overview, tips, itinerary } = req.body;

    const result = await pool.query(
      `INSERT INTO trips (user_id, destination, days, interests, pace, overview, tips, itinerary)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [
        req.userId,
        destination,
        days,
        interests || null,
        pace || null,
        overview || null,
        tips || [],
        JSON.stringify(itinerary || []),
      ]
    );

    const trip = { ...result.rows[0], _id: result.rows[0].id };
    res.status(201).json(trip);
  } catch (err) {
    console.error('SaveTrip error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteTrip = async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM trips WHERE id = $1 AND user_id = $2 RETURNING id',
      [req.params.id, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    res.json({ message: 'Trip deleted' });
  } catch (err) {
    console.error('DeleteTrip error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};
