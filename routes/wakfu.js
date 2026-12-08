const express = require('express');
const router = express.Router();

const recipes = require('../configs/wakfu/recipes.json');

// GET /api/wakfu
router.get('/', function (req, res) {
    res.send('Add /recipes');
});

// GET /api/wakfu/recipes
router.get('/recipes', function (req, res) {
    res.json(recipes);
});

module.exports = router;
