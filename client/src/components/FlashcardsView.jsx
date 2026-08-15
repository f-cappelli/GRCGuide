import { useEffect, useMemo, useState } from 'react';
import { fetchAllTerms } from '../api';

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function FlashcardsView() {
  const [allTerms, setAllTerms] = useState([]);
  const [deck, setDeck] = useState([]);
  const [filter, setFilter] = useState('');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAllTerms()
      .then((data) => {
        setAllTerms(data);
        setDeck(shuffle(data));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredCount = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return allTerms.length;
    return allTerms.filter(
      (entry) => entry.term.toLowerCase().includes(q) || entry.Definition.toLowerCase().includes(q)
    ).length;
  }, [allTerms, filter]);

  const buildDeck = (shouldShuffle) => {
    const q = filter.trim().toLowerCase();
    const source = q
      ? allTerms.filter(
          (entry) => entry.term.toLowerCase().includes(q) || entry.Definition.toLowerCase().includes(q)
        )
      : allTerms;
    setDeck(shouldShuffle ? shuffle(source) : source);
    setIndex(0);
    setFlipped(false);
  };

  const goTo = (nextIndex) => {
    if (deck.length === 0) return;
    const wrapped = (nextIndex + deck.length) % deck.length;
    setIndex(wrapped);
    setFlipped(false);
  };

  const current = deck[index];

  if (loading) return <p className="empty-state">Loading flashcards…</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="flashcards-view">
      <div className="flashcards-controls">
        <input
          type="search"
          placeholder="Limit deck to matching terms…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <span className="result-count">{filteredCount} in deck</span>
        <button onClick={() => buildDeck(false)}>Apply filter</button>
        <button onClick={() => buildDeck(true)}>Shuffle</button>
      </div>

      {deck.length === 0 ? (
        <p className="empty-state">No terms match this filter.</p>
      ) : (
        <>
          <p className="deck-progress">
            Card {index + 1} of {deck.length}
          </p>

          <div className={`flashcard ${flipped ? 'is-flipped' : ''}`} onClick={() => setFlipped((f) => !f)}>
            <div className="flashcard-inner">
              <div className="flashcard-face flashcard-front">
                <span className="flashcard-label">Term</span>
                <p>{current.term}</p>
              </div>
              <div className="flashcard-face flashcard-back">
                <span className="flashcard-label">Definition</span>
                <p>{current.Definition}</p>
                {current.Source && <p className="flashcard-source">Source: {current.Source}</p>}
              </div>
            </div>
          </div>
          <p className="flip-hint">Click the card to flip it</p>

          <div className="flashcard-nav">
            <button onClick={() => goTo(index - 1)}>← Previous</button>
            <button onClick={() => setFlipped((f) => !f)}>Flip</button>
            <button onClick={() => goTo(index + 1)}>Next →</button>
          </div>
        </>
      )}
    </div>
  );
}

export default FlashcardsView;
