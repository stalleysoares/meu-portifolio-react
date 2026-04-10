import React from 'react';

const Footer = () => {
  return (
    <footer className="glass-panel">
      <p>&copy; 2026 Criado por Stãlley Soares Paulino</p>
      <div className="social">
        <a href="mailto:stalleysoares12@hotmail.com">
          <i className="fas fa-envelope"></i>
        </a>
        <a target="_blank" rel="noopener noreferrer" href="https://instagram.com/stalleysoares">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="#">
          <i className="fab fa-linkedin"></i>
        </a>
      </div>
    </footer>
  );
};

export default Footer;