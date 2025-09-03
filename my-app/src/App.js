import React from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main className="App-main">
        <Dashboard />
        <div>HIiiiiiiiii</div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
