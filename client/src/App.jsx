import { useState } from 'react';
import SearchView from './components/SearchView';
import FlashcardsView from './components/FlashcardsView';
import './App.css';

function App() {
  const [mode, setMode] = useState('search');

  return (
    <div className="app">
      <header className="app-header">
        <h1>GRCGuide</h1>
        <p className="tagline">NIST SP 800-37r2 glossary, search &amp; flashcards</p>
        <nav className="mode-tabs">
          <button className={mode === 'search' ? 'active' : ''} onClick={() => setMode('search')}>
            Search
          </button>
          <button className={mode === 'flashcards' ? 'active' : ''} onClick={() => setMode('flashcards')}>
            Flashcards
          </button>
        </nav>
      </header>

      <main className="app-main">{mode === 'search' ? <SearchView /> : <FlashcardsView />}</main>
    </div>
  );
}

export default App;
