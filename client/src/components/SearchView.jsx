import { useEffect, useState } from 'react';
import { searchGlossary, fetchAllTerms } from '../api';

function SearchView() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const load = query.trim()
      ? searchGlossary(query.trim())
      : fetchAllTerms();

    load
      .then((data) => {
        if (cancelled) return;
        setResults(data);
        setSelected((current) =>
          current && data.some((entry) => entry.term === current.term) ? current : data[0] || null
        );
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <div className="search-view">
      <div className="search-bar">
        <input
          type="search"
          placeholder="Search GRC terms or definitions…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
        <span className="result-count">
          {loading ? 'Searching…' : `${results.length} term${results.length === 1 ? '' : 's'}`}
        </span>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="search-layout">
        <ul className="result-list">
          {results.map((entry) => (
            <li key={entry.term}>
              <button
                className={`result-item ${selected?.term === entry.term ? 'active' : ''}`}
                onClick={() => setSelected(entry)}
              >
                <span className="result-term">{entry.term}</span>
                <span className="result-snippet">{entry.Definition}</span>
              </button>
            </li>
          ))}
          {!loading && results.length === 0 && (
            <li className="empty-state">No terms match “{query}”.</li>
          )}
        </ul>

        <div className="term-detail">
          {selected ? (
            <>
              <h2>{selected.term}</h2>
              <p className="term-definition">{selected.Definition}</p>
              <dl className="term-meta">
                {selected.Source && (
                  <>
                    <dt>Source</dt>
                    <dd>{selected.Source}</dd>
                  </>
                )}
                {selected.Page && (
                  <>
                    <dt>Page</dt>
                    <dd>{selected.Page}</dd>
                  </>
                )}
              </dl>
            </>
          ) : (
            <p className="empty-state">Select a term to see its definition.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchView;
