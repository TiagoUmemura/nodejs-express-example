var express = require('express');
var router = express.Router();
const database = require('../db');

/* GET users listing. */
router.get('/', function(req, res, next) {
  try {
    const users = database.prepare('SELECT * FROM users').all();

    res.json({
      success: true,
      data: users
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      error: 'Database query failed'
    });
  }
});

module.exports = router;
