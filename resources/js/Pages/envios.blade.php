{{-- @extends('layouts.app')  --}}

@section('content')
<div class="container">
        
    <h1 style="color: #333; font-size: 2em; margin-bottom: 25px;">
        Política de Envíos
    </h1>

    
    <h3> 
        1. Cobertura de Envío
    </h3>
    <p> Realizamos envíos a toda la República Mexicana a través de paqueterías certificadas como [Ej: FedEx, DHL, Estafeta, etc.]. Por el momento, no realizamos envíos internacionales.</p>

    <h3> 
        2. Tiempos de Procesamiento y Entrega
    </h3>

        <ul>Tiempo de Procesamiento: Todos los pedidos son procesados en un plazo de [Ej: 1 a 2 días hábiles] después de recibir la confirmación de pago. Los pedidos no se procesan ni se envían en fines de semana o días festivos.</ul>
        <ul>Tiempo de Entrega: Una vez procesado, el tiempo de entrega estimado es de [Ej: 3 a 7 días hábiles], dependiendo de la paquetería y la dirección de destino. Este plazo es una estimación y puede variar por causas ajenas a Ford Zapata Pachuca.</ul>

    <h3> 
        3. Costos de Envío
    </h3>
    <ul>El costo del envío se calculará automáticamente durante el proceso de compra, antes de finalizar tu pago.</ul>
    <ul>Ofrecemos envío gratuito en compras superiores a $[Monto para envío gratis] MXN.</ul>
    <ul>El costo se basa en el peso, las dimensiones del paquete y la dirección de destino.</ul>
    
    <h3> 
        4. Seguimiento de Pedidos
    </h3>
    <p>Una vez que tu pedido haya sido enviado, recibirás un correo electrónico de confirmación que incluirá tu número de guía. Con este número, podrás rastrear el estado de tu paquete directamente en el sitio web de la paquetería correspondiente.</p>

    <h3> 
        5. Recepción del Paquete
    </h3>
    <p>Es responsabilidad del cliente proporcionar una dirección de entrega válida y correcta. Al recibir tu paquete, por favor revísalo antes de firmar de conformidad. Si notas que el empaque presenta daños significativos (abolladuras, roturas, etc.), te recomendamos no aceptar el paquete y contactarnos de inmediato a [Correo de Soporte] para que podamos ayudarte.</p>

    <span class="texto-negrita">En Ford Zapata Pachuca, nuestro compromiso es tu total satisfacción. A continuación, detallamos nuestras políticas de envío y devoluciones para asegurar un proceso claro, rápido y justo.</span>
    
    <h1 style="color: #333; font-size: 2em; margin-bottom: 25px;">
        Política de Devoluciones y Reembolsos
    </h1>

    <h3> 
        1. Plazo para Solicitar una Devolución 
    </h3>
    <p>Aceptamos solicitudes de devolución dentro de un plazo de [Ej: 15 días naturales] a partir de la fecha en que recibiste el producto. Pasado este tiempo, lamentablemente no podremos ofrecer un reembolso o cambio.</p>

    <h3> 
        2. Condiciones para la Devolución
    </h3>
    <p> Para que una devolución sea aprobada, el producto debe cumplir con las siguientes condiciones:</p>
    <ul>No haber sido instalado, usado, alterado o dañado.</ul>
    <ul>Encontrarse en su empaque original en perfectas condiciones (caja, etiquetas, plásticos, etc.).</ul>
    <ul>Incluir todos sus manuales, accesorios y partes originales.</ul>
    

    <h3> 
        3. Productos NO Elegibles para Devolución
    </h3>
    <p>Por la naturaleza de los productos, no se aceptan devoluciones en:</p>

    <ul>Partes eléctricas una vez que su empaque ha sido abierto.</ul>
    <ul>Productos marcados como "venta final" o en liquidación.</ul>
    <ul>Productos que hayan sido solicitados "sobre pedido" especialmente para el cliente.</ul>
    

    <h3> 
        4. Proceso para Solicitar una Devolución
    </h3>
    <ul>Contacto Inicial: Envía un correo electrónico a [Correo de Devoluciones] con el asunto "Solicitud de Devolución" y tu número de pedido. En el correo, explica el motivo de la devolución.</ul>
    <ul>Autorización: Nuestro equipo revisará tu solicitud. Si cumple con las políticas, te enviaremos las instrucciones y la dirección a la que deberás enviar el producto.</ul>
    <ul>Envío del Producto: Empaca el producto de forma segura (preferiblemente en una caja adicional para proteger el empaque original) y envíalo a la dirección proporcionada.</ul>
    <ul>Inspección y Reembolso: Una vez que recibamos el producto, nuestro equipo lo inspeccionará. Si todo está en orden, procesaremos tu reembolso en un plazo de [Ej: 5 a 7 días hábiles].</ul>
    
    <h3> 
        5. Costos de Envío por Devolución
    </h3>
    <p>El cliente es responsable de cubrir los costos de envío para devolver el producto, a menos que la devolución sea por un error directamente imputable a Ford Zapata Pachuca (ej. se envió un producto incorrecto o defectuoso de fábrica).<br>
Los costos de envío originales no son reembolsables.</p>
    
    <h3> 
        6. Proceso de Reembolso
    </h3>
    <p>El reembolso se realizará al mismo método de pago original utilizado en la compra. Ten en cuenta que el tiempo que tarda en reflejarse el reembolso puede variar dependiendo de tu institución bancaria.</p>

    
    <h3> 
        7. Garantías por Defecto de Fábrica
    </h3>
    <p>Si consideras que un producto tiene un defecto de fabricación, por favor contacta a nuestro equipo de soporte. La garantía es otorgada directamente por el fabricante y el proceso puede variar. Te asistiremos como intermediario para facilitar tu reclamación. La garantía no cubre daños por mala instalación o uso indebido.</p>
    
    <span class="texto-negrita">Ford Zapata Pachuca, nuestro compromiso es tu total satisfacción para asegurar un proceso claro, rápido y justo.</span> 


    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            background-color: #f0f0f0;
            display: flex;
            flex-direction: column;
            min-height: 100vh;
            color: #333;
        }

        .texto-negrita {
            font-weight: bold;
            font-style: italic;
        }

        .container {
            max-width: 900px;
            margin: 40px auto; 
            padding: 40px;
            background-color: #ffffff; 
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        h1 {
            color: #2a3382; 
            font-size: 1.8em; 
            margin-bottom: 25px;
            font-weight: bold;
            text-align: center;
        }
        h3 {
            color: #333;
            font-size: 1.1em;
            margin-top: 25px;
            margin-bottom: 5px;
            font-weight: bold;
        }
        p {
            font-size: 0.95em;
            line-height: 1.6;
            margin-bottom: 15px; 
        }
        ul {
            list-style: disc;
            padding-left: 25px;
            font-size: 0.95em;
            margin-bottom: 20px;
        }
        ul li {
            margin-bottom: 5px;
        }

    </style>


</div>
{{-- @endsection --}}