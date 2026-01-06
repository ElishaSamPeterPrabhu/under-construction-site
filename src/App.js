import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="container">
        <div className="logo-container">
          <img 
            src="/images/modus-2-logo.svg" 
            alt="Modus 2.0 Logo" 
            className="logo"
          />
        </div>
        
        <div className="construction-container">
          <img 
            src="/images/construction.svg" 
            alt="Under Construction" 
            className="construction-image"
          />
        </div>
        
        <h1 className="title">Site Under Construction</h1>
      </div>
    </div>
  );
}

export default App;

