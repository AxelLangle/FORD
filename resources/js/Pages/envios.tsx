import React from 'react';
import { Head } from '@inertiajs/react';
import BaseLayout from '@/Layouts/BaseLayout';

const EnviosDevoluciones: React.FC = () => {
    return (
        <BaseLayout>
            <Head title="Envíos y Devoluciones" />
            <div style={styles.body}>
                <div style={styles.container}>
                    <h1 style={styles.h1}>
                        Política de Envíos
                    </h1>

                <h3 style={styles.h3}> 
                    1. Cobertura de Envío
                </h3>
                <p style={styles.p}> Realizamos envíos a toda la República Mexicana a través de paqueterías certificadas como [Ej: FedEx, DHL, Estafeta, etc.]. Por el momento, no realizamos envíos internacionales.</p>

                <h3 style={styles.h3}> 
                    2. Tiempos de Procesamiento y Entrega
                </h3>

                <ul style={styles.ul}>
                    <li style={styles.ulLi}>Tiempo de Procesamiento: Todos los pedidos son procesados en un plazo de [Ej: 1 a 2 días hábiles] después de recibir la confirmación de pago. Los pedidos no se procesan ni se envían en fines de semana o días festivos.</li>
                    <li style={styles.ulLi}>Tiempo de Entrega: Una vez procesado, el tiempo de entrega estimado es de [Ej: 3 a 7 días hábiles], dependiendo de la paquetería y la dirección de destino. Este plazo es una estimación y puede variar por causas ajenas a Ford Zapata Pachuca.</li>
                </ul>

                <h3 style={styles.h3}> 
                    3. Costos de Envío
                </h3>
                <ul style={styles.ul}>
                    <li style={styles.ulLi}>El costo del envío se calculará automáticamente durante el proceso de compra, antes de finalizar tu pago.</li>
                    <li style={styles.ulLi}>Ofrecemos envío gratuito en compras superiores a $[Monto para envío gratis] MXN.</li>
                    <li style={styles.ulLi}>El costo se basa en el peso, las dimensiones del paquete y la dirección de destino.</li>
                </ul>
                
                <h3 style={styles.h3}> 
                    4. Seguimiento de Pedidos
                </h3>
                <p style={styles.p}>Una vez que tu pedido haya sido enviado, recibirás un correo electrónico de confirmación que incluirá tu número de guía. Con este número, podrás rastrear el estado de tu paquete directamente en el sitio web de la paquetería correspondiente.</p>

                <h3 style={styles.h3}> 
                    5. Recepción del Paquete
                </h3>
                <p style={styles.p}>Es responsabilidad del cliente proporcionar una dirección de entrega válida y correcta. Al recibir tu paquete, por favor revísalo antes de firmar de conformidad. Si notas que el empaque presenta daños significativos (abolladuras, roturas, etc.), te recomendamos no aceptar el paquete y contactarnos de inmediato a [Correo de Soporte] para que podamos ayudarte.</p>

                <p style={{ ...styles.p, ...styles.textoNegrita, ...styles.pBoldItalic }}>
                    En Ford Zapata Pachuca, nuestro compromiso es tu total satisfacción. A continuación, detallamos nuestras políticas de envío y devoluciones para asegurar un proceso claro, rápido y justo.
                </p>
                
                <h1 style={styles.h1}>
                    Política de Devoluciones y Reembolsos
                </h1>

                <h3 style={styles.h3}> 
                    1. Plazo para Solicitar una Devolución 
                </h3>
                <p style={styles.p}>Aceptamos solicitudes de devolución dentro de un plazo de [Ej: 15 días naturales] a partir de la fecha en que recibiste el producto. Pasado este tiempo, lamentablemente no podremos ofrecer un reembolso o cambio.</p>

                <h3 style={styles.h3}> 
                    2. Condiciones para la Devolución
                </h3>
                <p style={styles.p}> Para que una devolución sea aprobada, el producto debe cumplir con las siguientes condiciones:</p>
                <ul style={styles.ul}>
                    <li style={styles.ulLi}>No haber sido instalado, usado, alterado o dañado.</li>
                    <li style={styles.ulLi}>Encontrarse en su empaque original en perfectas condiciones (caja, etiquetas, plásticos, etc.).</li>
                    <li style={styles.ulLi}>Incluir todos sus manuales, accesorios y partes originales.</li>
                </ul>
                

                <h3 style={styles.h3}> 
                    3. Productos NO Elegibles para Devolución
                </h3>
                <p style={styles.p}>Por la naturaleza de los productos, no se aceptan devoluciones en:</p>

                <ul style={styles.ul}>
                    <li style={styles.ulLi}>Partes eléctricas una vez que su empaque ha sido abierto.</li>
                    <li style={styles.ulLi}>Productos marcados como "venta final" o en liquidación.</li>
                    <li style={styles.ulLi}>Productos que hayan sido solicitados "sobre pedido" especialmente para el cliente.</li>
                </ul>
                

                <h3 style={styles.h3}> 
                    4. Proceso para Solicitar una Devolución
                </h3>
                <ul style={styles.ul}>
                    <li style={styles.ulLi}>Contacto Inicial: Envía un correo electrónico a [Correo de Devoluciones] con el asunto "Solicitud de Devolución" y tu número de pedido. En el correo, explica el motivo de la devolución.</li>
                    <li style={styles.ulLi}>Autorización: Nuestro equipo revisará tu solicitud. Si cumple con las políticas, te enviaremos las instrucciones y la dirección a la que deberás enviar el producto.</li>
                    <li style={styles.ulLi}>Envío del Producto: Empaca el producto de forma segura (preferiblemente en una caja adicional para proteger el empaque original) y envíalo a la dirección proporcionada.</li>
                    <li style={styles.ulLi}>Inspección y Reembolso: Una vez que recibamos el producto, nuestro equipo lo inspeccionará. Si todo está en orden, procesaremos tu reembolso en un plazo de [Ej: 5 a 7 días hábiles].</li>
                </ul>
                
                <h3 style={styles.h3}> 
                    5. Costos de Envío por Devolución
                </h3>
                <p style={styles.p}>El cliente es responsable de cubrir los costos de envío para devolver el producto, a menos que la devolución sea por un error directamente imputable a Ford Zapata Pachuca (ej. se envió un producto incorrecto o defectuoso de fábrica).<br/>
                Los costos de envío originales no son reembolsables.</p>
                
                <h3 style={styles.h3}> 
                    6. Proceso de Reembolso
                </h3>
                <p style={styles.p}>El reembolso se realizará al mismo método de pago original utilizado en la compra. Ten en cuenta que el tiempo que tarda en reflejarse el reembolso puede variar dependiendo de tu institución bancaria.</p>

                
                <h3 style={styles.h3}> 
                    7. Garantías por Defecto de Fábrica
                </h3>
                <p style={styles.p}>Si consideras que un producto tiene un defecto de fabricación, por favor contacta a nuestro equipo de soporte. La garantía es otorgada directamente por el fabricante y el proceso puede variar. Te asistiremos como intermediario para facilitar tu reclamación. La garantía no cubre daños por mala instalación o uso indebido.</p>
                
                <p style={{ ...styles.p, ...styles.textoNegrita, ...styles.pBoldItalic }}>
                    Ford Zapata Pachuca, nuestro compromiso es tu total satisfacción para asegurar un proceso claro, rápido y justo.
                </p> 

                </div>
            </div>
        </BaseLayout>
    );
}

export default EnviosDevoluciones;

const styles = {
    body: {
            padding: '5px',
            backgroundColor: '#f0f0f0', 
    } as React.CSSProperties,

    textoNegrita: {
        fontWeight: 'bold',
        fontStyle: 'italic',
    } as React.CSSProperties,
    
    pBoldItalic: {
        marginTop: '25px', 
        marginBottom: '25px', 
        lineHeight: 1.6,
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