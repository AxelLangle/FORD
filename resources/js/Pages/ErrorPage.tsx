import React from 'react';
import logoUrl from '../../assets/images/logoFord.jpg'; 

interface ErrorPageProps {
    errorCode?: number;
    message?: string;  
    status?: number;   
}

const errorDetails: { [key: number]: { title: string; defaultMessage: string } } = {
    404: {
        title: '¡ERROR 404!',
        defaultMessage: 'Lo sentimos, la página que buscas no existe o ha sido movida. Por favor, verifica la URL o regresa a la página principal.',
    },
    403: {
        title: '¡ERROR 403!',
        defaultMessage: 'Acceso denegado. No tienes permiso para ver este recurso.',
    },
    500: {
        title: '¡ERROR 500!',
        defaultMessage: 'Lo sentimos, ha ocurrido un error interno en el servidor. Estamos trabajando para solucionarlo.',
    },
};


const ErrorPage: React.FC<ErrorPageProps> = ({ errorCode = 404, status }) => {
    
    const code = status || errorCode; 

    const details = errorDetails[code] || {
        title: `¡ERROR ${code}!`,
        defaultMessage: 'Ha ocurrido un error inesperado.',
    };

    const displayMessage = details.defaultMessage;

    return (
        <div style={styles.body}> 
            <div className="header" style={styles.header}>
                <img 
                    src={logoUrl} 
                    alt="Ford Logo" 
                    className="logo-ford" 
                    style={styles.logoFord}
                />  
            </div>       

            <div className="content" style={styles.content}>
                <h1 style={styles.h1}>{details.title}</h1>
                <p style={styles.p}>
                    {/* Mensaje fijo para el 404 */}
                    {code === 404 && <>Página no encontrada<br/></>} 
                    {/* Usar el mensaje por defecto */}
                    {displayMessage}
                </p>
                    
                <a href="/" className="btn-home" style={styles.btnHome}>
                    Volver a la página principal
                </a>
            </div>            
        </div>
    );
}

export default ErrorPage;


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
        textAlign: 'center',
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