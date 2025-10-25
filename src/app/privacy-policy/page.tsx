import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Política de Privacidad - Mi Tortuga Online",
    description: "Aprende cómo manejamos tus datos.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="prose prose-lg max-w-4xl mx-auto">
        <h1 className="font-headline">Política de Privacidad</h1>
        <p>
          Tu privacidad es importante para nosotros. Es política de Mi Tortuga Online
          respetar tu privacidad con respecto a cualquier información que podamos recopilar
          de ti a través de nuestro sitio web.
        </p>

        <h2>1. Información que Recopilamos</h2>
        <p>
          Solo pedimos información personal cuando realmente la necesitamos para
          proporcionarte un servicio. La recopilamos por medios justos y legales,
          con tu conocimiento y consentimiento. También te informamos por qué la
          recopilamos y cómo se utilizará.
        </p>
        
        <h3>Datos de Registro</h3>
        <p>
            Cuando visitas nuestro sitio web, nuestros servidores pueden registrar automáticamente los datos estándar proporcionados por tu navegador web. Puede incluir la dirección de Protocolo de Internet (IP) de tu computadora, el tipo y la versión de tu navegador, las páginas que visitas, la hora y la fecha de tu visita, el tiempo que pasas en cada página y otros detalles.
        </p>

        <h3>Información Personal</h3>
        <p>
            Podemos solicitar información personal, como tu: Nombre, Correo electrónico, Dirección de envío, Información de pago.
        </p>
        
        <h2>2. Cómo Usamos Tu Información</h2>
        <p>
            Usamos la información que recopilamos de varias maneras, incluyendo para:
        </p>
        <ul>
            <li>Proporcionar, operar y mantener nuestro sitio web</li>
            <li>Mejorar, personalizar y expandir nuestro sitio web</li>
            <li>Entender y analizar cómo utilizas nuestro sitio web</li>
            <li>Desarrollar nuevos productos, servicios, características y funcionalidades</li>
            <li>Procesar tus transacciones y enviarte información relacionada, incluidas confirmaciones de compra y facturas</li>
            <li>Enviarte comunicaciones de marketing y promocionales</li>
            <li>Detectar y prevenir el fraude</li>
        </ul>

        <h2>3. Seguridad</h2>
        <p>
          Nos tomamos la seguridad en serio y tomamos precauciones razonables para proteger
          tu información. Usamos tecnología SSL para encriptar la información sensible
          durante tus transacciones en línea.
        </p>
        
        <h2>4. Cambios a Esta Política</h2>
        <p>
            Podemos actualizar nuestra Política de Privacidad de vez en cuando. Te notificaremos cualquier cambio publicando la nueva Política de Privacidad en esta página. Se te recomienda revisar esta Política de Privacidad periódicamente para cualquier cambio.
        </p>
      </div>
    </div>
  );
}
