import { useState } from "react";
import "../../css/Hamburger.css";

export default function IconoHamburger() {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen((s) => !s);
  const close = () => setIsOpen(false);

  return (
    <>
      {/* Botón visible sólo cuando el menú está cerrado */}
      {!isOpen && (
        <div
          className={`hamburger header`}
          onClick={toggle}
          role="button"
          aria-label="Abrir menú"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") toggle();
          }}
        >
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      )}

      {/* Menú lateral y overlay controlados por el mismo estado */}
      <nav className={`mobile-menu ${isOpen ? "open" : ""}`}>
        {/* Botón de cerrado dentro del menú, alineado a la derecha */}
        {isOpen && (
          <button className="close-btn" onClick={close} aria-label="Cerrar menú"></button>
        )}
        <ul className="menu-links">
          <li>
            <a href="#inicio" onClick={close}>
              Inicio
            </a>
          </li>
          <li>
            <a href="#nosotros" onClick={close}>
              Sobre Nosotros
            </a>
          </li>
          <li>
            <a href="#servicios" onClick={close}>
              Servicios
            </a>
          </li>
          <li>
            <a href="#contacto" onClick={close}>
              Contacto
            </a>
          </li>
        </ul>
      </nav>

      {isOpen && <div className="overlay" onClick={close}></div>}
    </>
  );
}
