// Milestone 1

/* import "./App.css";
import { useState } from "react";

const App = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  const fetchProducts = async (text) => {
    if (!text.trim()) {
      setSuggestions([]);
      return;
    }

    try {
      const res = await fetch(`http://localhost:3333/products?search=${encodeURIComponent(text)}`);
      if (!res.ok) {
        throw new Error(`Errore HTTP: ${res.status}`);
      }
      const data = await res.json();
      setSuggestions(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    fetchProducts(value);
  }

  return (
    <div className="autocomplete">
      <input type="text"
        placeholder="Scrivi qualcosa..."
        value={query}
        onChange={handleChange}
      />

      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((s) => (
            <li key={s.id}>{s.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default App; */

// Milestone 2

import "./App.css";
import { useState, useEffect, useCallback } from "react";

const App = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  const fetchProducts = useCallback(async (text) => {
    try {
      const res = await fetch(`http://localhost:3333/products?search=${encodeURIComponent(text)}`);
      if (!res.ok) {
        throw new Error(`Errore HTTP: ${res.status}`);
      }
      const data = await res.json();
      setSuggestions(data);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(() => {
      fetchProducts(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, fetchProducts]);

  const handleChange = (e) => {
    setQuery(e.target.value);
  }

  return (
    <div className="autocomplete">
      <input type="text"
        placeholder="Scrivi qualcosa..."
        value={query}
        onChange={handleChange}
      />

      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((s) => (
            <li key={s.id}>{s.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default App;