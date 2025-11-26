import React from 'react';
import { Head } from '@inertiajs/react';
import BaseLayout from '@/Layouts/BaseLayout';

const AvisoPrivacidad: React.FC = () => {
    return (
        <BaseLayout>
            <Head title="Aviso de Privacidad" />
            <div style={styles.body}>
                <div style={styles.container}>
                    <h1 style={styles.h1}>
                        Aviso y Política de Privacidad - Ford Zapata Pachuca
                    </h1>

                <p style={styles.p}>
                    Fecha de última actualización: [Fecha]
                </p>
                
                <h3 style={styles.h3}> 
                    1. ACEPTACIÓN Y OBJETO
                </h3>
                <p style={styles.p}>En cumplimiento con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), [Razón Social de la Concesionaria] (en adelante "Ford Zapata Pachuca"), con domicilio en [Dirección Fiscal Completa, Pachuca, Hidalgo], es el responsable del uso y protección de sus datos personales, y al respecto le informamos lo siguiente.</p>

                <h3 style={styles.h3}> 
                    2. DATOS PERSONALES QUE RECABAMOS 
                </h3>
                <p style={styles.p}>Para llevar a cabo las finalidades descritas en la presente política de privacidad, utilizaremos los siguientes datos personales:</p>
                
                <ul style={styles.ul}>
                    <li style={styles.ulLi}>Datos de Identificación y Contacto: Nombre completo, domicilio de entrega, correo electrónico, número de teléfono.</li>
                    <li style={styles.ulLi}>Datos Fiscales: Registro Federal de Contribuyentes (RFC) y domicilio fiscal para la emisión de facturas.</li>
                    <li style={styles.ulLi}>Datos Financieros: No almacenamos directamente los datos de su tarjeta de crédito o débito. Estos datos son recopilados y procesados a través de nuestras pasarelas de pago certificadas [Ej: Stripe, PayPal, Mercado Pago], las cuales cuentan con sus propios estándares de seguridad.</li>
                    <li style={styles.ulLi}>Datos de Navegación: Dirección IP, tipo de navegador, cookies, y otras tecnologías de rastreo para mejorar su experiencia en nuestro sitio web.</li>
                </ul>

                <h3 style={styles.h3}> 
                    3. FINALIDADES DEL TRATAMIENTO DE SUS DATOS PERSONALES
                </h3>
                <p style={styles.p}>Los datos personales que recabamos de usted, los utilizaremos para las siguientes finalidades que son necesarias para el servicio que solicita (Finalidades Primarias):</p>
                <ul style={styles.ul}>
                    <li style={styles.ulLi}>Identificarlo y gestionar su registro como usuario en nuestro sitio web.</li>
                    <li style={styles.ulLi}>Procesar, dar seguimiento y entregar sus pedidos de autopartes y refacciones.</li>
                    <li style={styles.ulLi}>Realizar el proceso de facturación y cobro de los productos adquiridos.</li>
                    <li style={styles.ulLi}>Atender sus solicitudes de información, dudas, quejas o sugerencias.</li>
                    <li style={styles.ulLi}>Gestionar devoluciones, reembolsos y reclamaciones de garantía.</li>
                    <li style={styles.ulLi}>Notificarle sobre el estado de sus pedidos y envíos.</li>
                    <li style={styles.ulLi}>De manera adicional, utilizaremos su información personal para las siguientes Finalidades Secundarias, que no son necesarias para el servicio solicitado, pero que nos permiten y facilitan brindarle una mejor atención:</li>
                    <li style={styles.ulLi}>Enviarle correos electrónicos con promociones, descuentos, novedades y publicidad sobre nuestros productos.</li>
                    <li style={styles.ulLi}>Realizar encuestas de satisfacción para evaluar la calidad de nuestro servicio.</li>
                    <li style={styles.ulLi}>Analizar sus preferencias de compra para personalizar su experiencia en el sitio.</li>
                    <li style={styles.ulLi}>Negativa para finalidades secundarias: Si no desea que sus datos personales sean tratados para estas finalidades secundarias, puede manifestarlo desde ahora enviando un correo electrónico a [Correo para asuntos de privacidad, ej: privacidad@fordzapatapachuca.com] con el asunto "Negativa a Finalidades Secundarias".</li>
                </ul>
                
                
                <h3 style={styles.h3}> 
                    9. CONSENTIMIENTO
                </h3>
                <p style={styles.p}> Al proporcionar sus datos personales de forma voluntaria a través de nuestro sitio web, se entenderá que usted otorga su consentimiento para que sean tratados de conformidad con los términos de la presente política de privacidad.</p>
                
                </div>
            </div>
        </BaseLayout>
    );
}

export default AvisoPrivacidad;

const styles = {
    body: {
        padding: '5px',
        backgroundColor: '#f0f0f0', 
    } as React.CSSProperties,

    container: {
        maxWidth: '900px',
        margin: '40px auto', 
        padding: '40px',
        backgroundColor: '#ffffff', 
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    } as React.CSSProperties, 

    h1: {
        color: '#2a3382', 
        fontSize: '1.8em', 
        marginBottom: '25px',
        fontWeight: 'bold',
        textAlign: 'center',
    } as React.CSSProperties,

    h3: {
        color: '#333',
        fontSize: '1.1em',
        marginTop: '25px',
        marginBottom: '5px',
        fontWeight: 'bold',
    } as React.CSSProperties,

    p: {
        fontSize: '0.95em',
        lineHeight: 1.6,
        marginBottom: '15px', 
    } as React.CSSProperties,

    ul: {
        listStyle: 'disc',
        paddingLeft: '25px',
        fontSize: '0.95em',
        marginBottom: '20px',
    } as React.CSSProperties,
    
    ulLi: {
        marginBottom: '5px',
    } as React.CSSProperties,
};