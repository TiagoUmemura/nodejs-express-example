var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.json({
    name: 'John Doe',
    email: 'test@example.com'
  });
});

module.exports = router;
