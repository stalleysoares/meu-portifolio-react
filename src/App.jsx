import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Sobre from './components/Sobre';
import Projetos from './components/Projetos';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`app-container ${darkMode ? 'dark' : ''}`}>
      <div className="blob one"></div>
      <div className="blob two"></div>

      <Header darkMode={darkMode} toggleTheme={toggleTheme} />
      
      <main>
        <Sobre />
        <Projetos />
      </main>

      <Footer />
    </div>
  );
}

export default App;