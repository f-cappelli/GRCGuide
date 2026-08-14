const express = require('express');
const { getAllTerms, getTerm, searchTerms } = require('../data/glossaryStore');

const router = express.Router();

// GET /api/glossary?q=search-term
router.get('/', (req, res) => {
  const { q } = req.query;
  const results = q ? searchTerms(q) : getAllTerms();
  res.json({ count: results.length, results });
});

// GET /api/glossary/:term
router.get('/:term', (req, res) => {
  const entry = getTerm(req.params.term);
  if (!entry) {
    return res.status(404).json({ error: `Term "${req.params.term}" not found` });
  }
  res.json(entry);
});

module.exports = router;
