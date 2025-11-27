import React from 'react';
import { Head } from '@inertiajs/react';
import BaseLayout from '@/Layouts/BaseLayout';

const Terminos: React.FC = () => {
    return (
        <BaseLayout>
            <Head title="Términos y Condiciones" />

            <div style={styles.body}>
                <div style={styles.container}>
                    <h1 style={styles.h1}>
                        Términos y Condiciones de Uso <br /> Ford Zapata Pachuca
                    </h1>

                    <p style={styles.p}>
                        Bienvenido a Terminos y condiciones de Ford Zapata, la plataforma de comercio electrónico oficial de Ford Zapata Pachuca, miembro de Grupo Zapata.
                        <br />
                        Lea detenidamente los siguientes Términos y Condiciones antes de utilizar este sitio web. Al acceder, navegar o realizar una compra en https://fordzapata_pachuca.com, usted (en adelante "el Usuario") declara haber leído, entendido y aceptado incondicionalmente los presentes Términos y Condiciones en su totalidad. Si no está de acuerdo con ellos, por favor absténgase de utilizar este sitio.
                        <br />
                    </p>

                    <h3 style={styles.h3}> 
                        1. ACEPTACIÓN Y OBJETO
                    </h3>
                    <p style={styles.p}> El presente documento establece los términos y condiciones que rigen el uso del sitio web https://fordzapata_pachuca.com (en adelante, el "Sitio Web") y la compra de productos a través del mismo. La empresa responsable es [Razón Social de la Concesionaria], con domicilio en [Dirección Fiscal Completa, Pachuca, Hidalgo], en adelante "Ford Zapata Pachuca".</p>

                    <h3 style={styles.h3}> 
                        2. USO DEL SITIO WEB Y RESPONSABILIDADES DEL USUARIO
                    </h3>
                    <p style={styles.p}> El Usuario se compromete a:</p>
            
                    <ul style={styles.ul}>
                        <li style={styles.ulLi}>Hacer uso del Sitio Web exclusivamente para realizar consultas o pedidos legalmente válidos.</li>
                        <li style={styles.ulLi}>No realizar ningún pedido falso o fraudulento. Si se pudiera considerar que se ha hecho un pedido de esta índole, Ford Zapata Pachuca está autorizado a anularlo e informar a las autoridades pertinentes.</li>
                        <li style={styles.ulLi}>Proporcionar información de contacto veraz y exacta (correo electrónico, dirección de entrega, etc.) para el correcto procesamiento de sus pedidos.</li>
                        <li style={styles.ulLi}>Ser el único responsable de la confidencialidad y seguridad de su cuenta y contraseña.</li>
                    </ul>

                    <h3 style={styles.h3}> 
                        3. PRODUCTOS: DESCRIPCIÓN, COMPATIBILIDAD Y DISPONIBILIDAD
                    </h3>
                    
                    <ul style={styles.ul}>
                        <li style={styles.ulLi}>3.1. Descripción: Las imágenes, fotografías y descripciones de los productos ofrecidos en el Sitio Web son de carácter ilustrativo y pueden no representar con total exactitud las características del producto final.</li>
                        <li style={styles.ulLi}>3.2. Compatibilidad: Es responsabilidad exclusiva del Usuario verificar que la autoparte o refacción seleccionada sea compatible con el modelo, año y versión de su vehículo antes de finalizar la compra. Ford Zapata Pachuca proporcionará información de compatibilidad a modo de guía, pero no se hace responsable por compras de piezas incorrectas. Se recomienda al Usuario consultar el manual de su vehículo o a un técnico especializado.</li>
                        <li style={styles.ulLi}>3.3. Disponibilidad y Precios: Todos los pedidos de productos están sujetos a disponibilidad. Los precios se muestran en Pesos Mexicanos (MXN) y, a menos que se indique lo contrario, no incluyen el Impuesto al Valor Agregado (IVA) ni los gastos de envío. Ford Zapata Pachuca se reserva el derecho de modificar los precios en cualquier momento y sin previo aviso.</li>
                    </ul>
                    
                    <h3 style={styles.h3}> 
                        4. PROCESO DE COMPRA Y PAGO
                    </h3>
                    <p style={styles.p}>El Usuario deberá seguir el procedimiento de compra online y hacer clic en "Finalizar Compra". Tras esto, recibirá un correo electrónico acusando recibo de su pedido ("Confirmación de Pedido"). Esto no significa que el pedido haya sido aceptado, ya que el mismo constituye una oferta que el Usuario nos hace para comprar. Todos los pedidos están sujetos a nuestra aceptación, la cual será confirmada a través del envío del producto.
                        <br />Los métodos de pago aceptados son: [Ej: Tarjeta de crédito/débito (Visa, MasterCard), PayPal, Transferencia Bancaria, etc.].
                    </p>

                    <h3 style={styles.h3}> 
                        5. ENVÍO Y ENTREGA
                    </h3>
                    <ul style={styles.ul}>
                        <li style={styles.ulLi}>5.1. Cobertura: Realizamos envíos a [Ej: toda la República Mexicana].</li>
                        <li style={styles.ulLi}>5.2. Tiempos de Entrega: El tiempo de entrega es una estimación y dependerá de la paquetería y la dirección de destino. Ford Zapata Pachuca no se hace responsable por demoras imputables a la empresa de mensajería.</li>
                        <li style={styles.ulLi}>5.3. Costos de Envío: El costo del envío será calculado y mostrado al Usuario antes de finalizar la compra.</li>
                        <li style={styles.ulLi}>5.4. Riesgo de Pérdida: El riesgo de pérdida o daño de los productos se transfiere al Usuario en el momento en que estos son entregados a la empresa de paquetería.</li>
                    </ul>
                    
                    <h3 style={styles.h3}> 
                        6. POLÍTICA DE DEVOLUCIONES, REEMBOLSOS Y GARANTÍAS
                    </h3>
                    <ul style={styles.ul}>
                        <li style={styles.ulLi}>6.1. Devoluciones: El Usuario dispone de un plazo de [Ej: 15 días naturales] desde la recepción del producto para solicitar una devolución, siempre y cuando el producto se encuentre en su empaque original, no haya sido instalado, usado, ni presente daños. Los costos de envío por devolución correrán por cuenta del Usuario, a menos que la devolución sea por un error imputable a Ford Zapata Pachuca.</li>
                        <li style={styles.ulLi}>6.2. Reembolsos: Una vez recibido y verificado el producto devuelto, se procederá al reembolso a través del mismo método de pago original.</li>
                        <li style={styles.ulLi}>6.3. Garantías: La garantía de los productos, si la hubiera, es otorgada directamente por el fabricante. Ford Zapata Pachuca actuará como intermediario para facilitar el proceso de reclamación. La garantía cubre únicamente defectos de fabricación y no aplica en casos de mala instalación, uso indebido, desgaste normal o daños causados por el Usuario.</li>
                    </ul>

                    <h3 style={styles.h3}> 
                        7. RESPONSABILIDAD Y EXENCIÓN DE RESPONSABILIDAD
                    </h3>
                    <p style={styles.p}>Ford Zapata Pachuca no se hace responsable por ningún daño, perjuicio o pérdida al Usuario causados por fallas en el sistema, en el servidor o en Internet. Asimismo, no nos hacemos responsables por los daños de cualquier naturaleza que pudieran ocasionarse al vehículo del Usuario o a terceros como resultado de una instalación incorrecta o no profesional de las autopartes adquiridas. Se recomienda encarecidamente que la instalación de todas las refacciones sea realizada por un técnico automotriz certificado.</p>
                    
                    
                    <h3 style={styles.h3}> 
                        8. PROPIEDAD INTELECTUAL
                    </h3>
                    <p style={styles.p}>Todo el contenido del Sitio Web, incluyendo pero no limitado a logos, textos, gráficos, imágenes y código fuente, es propiedad de Ford Zapata Pachuca, Grupo Zapata y/o sus proveedores y licenciatarios, y está protegido por las leyes de propiedad industrial e intelectual de México. Las marcas "Ford" y sus logos son propiedad de Ford Motor Company.</p>

                    <h3 style={styles.h3}> 
                        9. POLÍTICA DE PRIVACIDAD
                    </h3>
                    <p style={styles.p}>El tratamiento de los datos personales del Usuario se rige por nuestra Política de Privacidad, la cual forma parte integral de estos Términos y Condiciones. Puede consultarla en: [Enlace a su Política de Privacidad].</p>
                    
                    <h3 style={styles.h3}> 
                        10. MODIFICACIONES
                    </h3>
                    <p style={styles.p}>Ford Zapata Pachuca se reserva el derecho de modificar, en cualquier momento y sin previo aviso, la presentación y configuración del Sitio Web, así como los presentes Términos y Condiciones.</p>
                    
                    <h3 style={styles.h3}> 
                        11. LEGISLACIÓN APLICABLE Y JURISDICCIÓN
                    </h3>
                    <p style={styles.p}>Para la interpretación y cumplimiento de los presentes términos y condiciones, las partes se someten a la jurisdicción de los tribunales competentes de la ciudad de Pachuca de Soto, Hidalgo, renunciando expresamente a cualquier otro fuero que pudiere corresponderles por razón de sus domicilios presentes o futuros.</p>
                    
                    <h3 style={styles.h3}> 
                        12. CONTACTO
                    </h3>
                    <p style={styles.p}>Para cualquier duda o aclaración sobre estos Términos y Condiciones, por favor contáctenos</p>
                </div>
            </div>
        </BaseLayout>
    );
}

export default Terminos;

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