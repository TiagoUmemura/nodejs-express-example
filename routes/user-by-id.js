var express = require('express');
var router = express.Router();
const database = require('../db');

/* GET users listing. */
router.get('/', function(req, res, next) {
  try {
    const id = Number(req.query.id);
    const user = database
      .prepare('SELECT * FROM users WHERE id = ?')
      .get(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: user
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