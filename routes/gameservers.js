const express = require('express');
const router = express.Router();

const gameServers = require('../configs/gameservers/gameservers.json');

// GET /api/gameservers
router.get('/', function (req, res) {
    res.json(gameServers);
});

module.exports = router;
