const Header = ({ darkMode, toggleTheme }) => (
  <header className="glass-panel">
    <h3>Stãlley Soares Paulino</h3>
    <nav>
      <a href="#sobre">Sobre mim</a>
      <a href="#projetos">Projetos</a>
      <button id="theme-toggle" onClick={toggleTheme}>
        <i className={`fas ${darkMode ? 'fa-sun' : 'fa-moon'}`}></i>
      </button>
    </nav>
  </header>
);
export default Header;