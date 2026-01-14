import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://v2.jokeapi.dev/joke/Any?safe-mode');
      const data = await response.json();
      setJoke(data);
    } catch (error) {
      console.error("Error fetching joke:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch a joke on initial load
  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg text-center" style={{ maxWidth: '500px', width: '100%' }}>
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">Random Joke Generator</h3>
        </div>
        <div className="card-body py-5">
          {loading ? (
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          ) : (
            <div>
              {joke?.type === 'single' ? (
                <p className="fs-4 fw-medium">{joke.joke}</p>
              ) : (
                <>
                  <p className="fs-5 text-muted italic">"{joke?.setup}"</p>
                  <p className="fs-4 fw-bold text-dark">{joke?.delivery}</p>
                </>
              )}
            </div>
          )}
        </div>
        <div className="card-footer bg-light">
          <button 
            className="btn btn-primary btn-lg w-100" 
            onClick={fetchJoke}
            disabled={loading}
          >
            {loading ? 'Thinking...' : 'Tell Me Another!'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;