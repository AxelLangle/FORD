import React from 'react';
import logoUrl from '../../assets/images/logoFord.jpg';

const Error404: React.FC = () => {
    
    
    return (
        
        <div style={styles.body}> 
            <div className="header" style={styles.header}>
            <div style={styles.body}> 
                <div className="header" style={styles.header}>
                    <img 
                        src={logoUrl} // ¡Usar la variable de importación!
                        alt="Ford Logo" 
                        className="logo-ford" 
                        style={styles.logoFord}
                    />  
                </div>

                <div className="content" style={styles.content}>
                    <h1 style={styles.h1}>¡ERROR 404!</h1>
                    <p style={styles.p}>
                        Página no encontrada<br/>
                        Lo sentimos, la página que buscas no existe o ha sido movida. Por favor, verifica la URL o regresa a la página principal.
                    </p>
                    
                    <a href="/" className="btn-home" style={styles.btnHome}>
                        Volver a la página principal
                    </a>
                </div>
            </div>
    );
}

export default Error404;


const styles = {
    body: {
        fontFamily: 'Arial, sans-serif',
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: '#fff', 
        color: '#333',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
    } as React.CSSProperties,

    header: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        padding: '20px',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start', 
    } as React.CSSProperties,

    logoFord: {
        height: '50px', 
        marginRight: '15px',
    } as React.CSSProperties,

    content: {
        flexGrow: 1, 
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    } as React.CSSProperties,

    h1: {
        fontSize: '5em', 
        color: '#2a3382', 
        marginBottom: '20px',
        textTransform: 'uppercase',
        fontWeight: 'bold',
    } as React.CSSProperties,

    p: {
        fontSize: '1.1em',
        lineHeight: 1.6,
        maxWidth: '600px',
        marginBottom: '30px',
    } as React.CSSProperties,

    btnHome: {
        backgroundColor: '#f0f0f5', 
        color: '#2a3382', 
        padding: '12px 25px',
        borderRadius: '5px',
        textDecoration: 'none',
        fontWeight: 'bold',
    } as React.CSSProperties,
};