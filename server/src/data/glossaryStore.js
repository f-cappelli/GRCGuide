const fs = require('fs');
const path = require('path');

const GLOSSARY_PATH = path.join(__dirname, '..', '..', 'data', 'NIST_SP_800-37r2_Appendix_B_Glossary.json');

let cache = null;

function loadGlossary() {
  if (!cache) {
    const raw = fs.readFileSync(GLOSSARY_PATH, 'utf-8');
    cache = JSON.parse(raw);
  }
  return cache;
}

function getAllTerms() {
  const glossary = loadGlossary();
  return Object.entries(glossary).map(([term, fields]) => ({ term, ...fields }));
}

function getTerm(term) {
  const glossary = loadGlossary();
  const key = Object.keys(glossary).find((k) => k.toLowerCase() === term.toLowerCase());
  return key ? { term: key, ...glossary[key] } : null;
}

function searchTerms(query) {
  const q = query.toLowerCase();
  return getAllTerms().filter(
    (entry) => entry.term.toLowerCase().includes(q) || entry.Definition.toLowerCase().includes(q)
  );
}

module.exports = { getAllTerms, getTerm, searchTerms };
