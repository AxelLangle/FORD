import React from 'react';
import { Head } from '@inertiajs/react';
import BaseLayout from '@/Layouts/BaseLayout';


interface ContactanosProps {
  // Añadir props aquí si las necesitas
}

const Contactanos: React.FC<ContactanosProps> = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Mensaje enviado (lógica pendiente)");
  };

  return (
    <BaseLayout>
            <Head title="Términos y Condiciones" />

    <div style={styles.container}>
      <h1 style={styles.title}>Contáctanos</h1>
      <p style={styles.subtitle}>
        Estamos aquí para ayudarte. Ponte en contacto con nosotros a través de cualquiera de los <br></br> siguientes canales
      </p>

      <div style={styles.contentWrapper}>
        
        <div style={styles.contactInfo}>
          <h3 style={styles.infoTitle}>Información de contacto</h3>
          
          <div style={styles.infoSection}>
            <p style={styles.role}>**Gerente de refacciones Ford Zapata Pachuca**</p>
            <p>Ing. Antonio Castañeda</p>
            <p>Tel: **771 236 0125**</p>
            <p>Correo: <a href="mailto:acastanedaq@zapata.com.mx" style={styles.link}>acastanedaq@zapata.com.mx</a></p>
          </div>

          <h3 style={styles.infoTitle}>Asesores de ventas</h3>
            <div style={styles.infoSection}>
              <p>Ing. Antonio Castañeda</p>
              <p>Tel: **771 236 0125**</p>
              <p>Correo: <a href="acastanedaq@zapata.com.mx" style={styles.link}>acastanedaq@zapata.com.mx</a></p>
            </div>
            <div style={styles.infoSection}>
              <p>Ing. Antonio Castañeda</p>
              <p>Tel: **771 236 0125**</p>
              <p>Correo: <a href="acastanedaq@zapata.com.mx" style={styles.link}>acastanedaq@zapata.com.mx</a></p>
            </div>
            <div style={styles.infoSection}>
              <p>Ing. Antonio Castañeda</p>
              <p>Tel: **771 236 0125**</p>
              <p>Correo: <a href="acastanedaq@zapata.com.mx" style={styles.link}>acastanedaq@zapata.com.mx</a></p>
            </div>

        </div>

        <div style={styles.formCard}>
          <h3 style={styles.infoTitle}>Envíanos un mensaje</h3>
          
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label htmlFor="nombre" style={styles.label}>Nombre</label>
              <input
                type="text"
                id="nombre"
                placeholder="Ingresa tu nombre"
                style={styles.input}
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label htmlFor="correo" style={styles.label}>Correo electrónico</label>
              <input
                type="email"
                id="correo"
                placeholder="Ingresa tu correo electrónico"
                style={styles.input}
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label htmlFor="telefono" style={styles.label}>Teléfono</label>
              <input
                type="tel"
                id="telefono"
                placeholder="Ingresa tu número de teléfono"
                style={styles.input}
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label htmlFor="mensaje" style={styles.label}>Mensaje</label>
              <textarea
                id="mensaje"
                placeholder="Escribe tu mensaje"
                rows={5}
                style={{...styles.input, ...styles.textarea}} 
                required
              />
            </div>
            
            <button type="submit" style={styles.submitButton}>
              Enviar
            </button>
          </form>
        </div>
      </div>
    </div>
    </BaseLayout>
  );
};

export default Contactanos;

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    textAlign: 'center',
    fontSize: '38px',
    fontWeight: 'bold',
    color: '#003366',
    marginBottom: '10px',
  },
  subtitle: {
    textAlign: 'center',
    fontSize: '18px',
    color: '#666',
    marginBottom: '40px',
  },
  contentWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '30px',
  },
  contactInfo: {
    flex: 1,
    padding: '20px',
  },
  formCard: {
    flex: 1,
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '30px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    backgroundColor: '#eeeeee',
  },
  infoTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '20px',
    color: '#000',
  },
  infoSection: {
    marginBottom: '20px',
    lineHeight: '1.6',
    fontSize: '16px',
    color: '#333',
  },
  role: {
    fontWeight: 'bold',
    marginBottom: '5px',
    color: '#000', 
  },
  link: {
    color: '#007bff',
    textDecoration: 'none',
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '5px',
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '16px',
    boxSizing: 'border-box',
  },
  textarea: {
    resize: 'vertical',
  },
  submitButton: {
    backgroundColor: '#003366',
    color: 'white',
    padding: '12px 25px',
    border: 'none',
    borderRadius: '4px',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    alignSelf: 'flex-start',
    marginTop: '10px',
  },
}; 