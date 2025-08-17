// routes/users.js
const express = require('express');
const router = express.Router();
const db = require('../db');
const jwt = require('jsonwebtoken');

// Middleware to verify token
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).send({ message: 'No token provided' });

  const token = authHeader.split(' ')[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).send({ message: 'Invalid token' });
    req.userId = decoded.id;
    next();
  });
}

// GET /api/users — protected route
router.get('/users', verifyToken, (req, res) => {
  db.query('SELECT id, email FROM users', (err, results) => {
    if (err) return res.status(500).send({ message: 'Error fetching users' });
    res.send(results);
  });
});

module.exports = router;