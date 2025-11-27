import { useState } from "react";
import { Link } from '@inertiajs/react';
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
            <Link href="/" onClick={close}>
              Inicio
            </Link>
          </li>
          <li>
            <a href="/categoria/todos" onClick={close}>
              Todo
            </a>
          </li>
          <li>
            <Link href="/aviso-de-privacidad" onClick={close}>
              Aviso
            </Link>
          </li>
          <li>
            <a href="#contacto" onClick={close}>
              Contacto
            </a>
          </li>
          <li>
            <Link href="/envios-y-devoluciones" onClick={close}>
              Envíos y Devoluciones
            </Link>
          </li>
          <li>
            <Link href="/terminos-y-condiciones" onClick={close}>
              Términos y Condiciones
            </Link>
          </li>
        </ul>
      </nav>

      {isOpen && <div className="overlay" onClick={close}></div>}
    </>
  );
}
