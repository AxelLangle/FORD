import React, { useState } from 'react';

// IMPORTANTE: Aquí ponemos el nombre real de tu archivo
import './Hamburger.css'; 

export const Menu: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <header className="navbar-header">
        {/* BOTÓN HAMBURGUESA */}
        <div 
          className={`hamburger ${isOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
        >
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>

        {/* LOGO */}
        <div className="logo">Mi Marca</div>
      </header>

      {/* MENÚ LATERAL */}
      <nav className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <ul className="menu-links">
          <li><a href="#inicio" onClick={closeMenu}>Inicio</a></li>
          <li><a href="#nosotros" onClick={closeMenu}>Sobre Nosotros</a></li>
          <li><a href="#servicios" onClick={closeMenu}>Servicios</a></li>
          <li><a href="#contacto" onClick={closeMenu}>Contacto</a></li>
        </ul>
      </nav>

      {/* OVERLAY */}
      {isOpen && <div className="overlay" onClick={closeMenu}></div>}
    </>
  );
};