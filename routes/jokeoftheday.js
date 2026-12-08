const express = require('express');
const router = express.Router();

const API_URL = 'https://api.jokes.one/jod';

// GET /api/jokes/jod
router.get('/', async function (req, res) {
    try {
        const response = await fetch(API_URL, { signal: AbortSignal.timeout(10000) });
        if (!response.ok) {
            return res.status(502).json({ error: `Upstream returned ${response.status}` });
        }
        res.json(await response.json());
    } catch (error) {
        res.status(502).json({ error: 'Failed to fetch joke of the day' });
    }
});

module.exports = router;
