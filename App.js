
import React, { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <div className="container">
      <h1>Primver</h1>
      <p>Destek Primini Ver, Takımının Yanında Ol!</p>
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="E-posta adresiniz"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Gönder</button>
        </form>
      ) : (
        <p>Teşekkürler! Gelişmelerden haberdar edileceksiniz.</p>
      )}
      <footer>© {new Date().getFullYear()} Primver.com</footer>
    </div>
  );
}

export default App;
