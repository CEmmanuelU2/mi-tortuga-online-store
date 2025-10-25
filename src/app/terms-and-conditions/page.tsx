import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Términos y Condiciones - Mi Tortuga Online",
    description: "Lee nuestros términos de servicio.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="prose prose-lg max-w-4xl mx-auto">
        <h1 className="font-headline">Términos y Condiciones</h1>
        <p>
          Por favor, lee estos términos y condiciones cuidadosamente antes de usar Nuestro
          Servicio.
        </p>

        <h2>1. Aceptación de los Términos</h2>
        <p>
          Al acceder o utilizar nuestro sitio web, aceptas estar sujeto a estos Términos. Si
          no estás de acuerdo con alguna parte de los términos, entonces no podrás acceder al
          Servicio.
        </p>

        <h2>2. Compras</h2>
        <p>
          Si deseas comprar cualquier producto o servicio disponible a través del
          Servicio ("Compra"), se te puede pedir que suministres cierta
          información relevante para tu Compra, incluyendo, sin limitación,
          tu número de tarjeta de crédito, la fecha de vencimiento de tu tarjeta de crédito, tu
          dirección de facturación y tu información de envío.
        </p>

        <h2>3. Contenido</h2>
        <p>
          Nuestro Servicio te permite publicar, enlazar, almacenar, compartir y de otra manera
          hacer disponible cierta información, texto, gráficos, videos u otro
          material ("Contenido"). Eres responsable del Contenido que publicas
          en o a través del Servicio, incluyendo su legalidad, fiabilidad y
          adecuación.
        </p>

        <h2>4. Cuentas</h2>
        <p>
          Cuando creas una cuenta con nosotros, garantizas que eres mayor de
          18 años, y que la información que nos proporcionas es precisa,
          completa y actual en todo momento. La información inexacta, incompleta u
          obsoleta puede resultar en la terminación inmediata de tu
          cuenta en el Servicio.
        </p>

        <h2>5. Propiedad Intelectual</h2>
        <p>
          El Servicio y su contenido original, características y funcionalidad son
          y seguirán siendo propiedad exclusiva de Mi Tortuga Online y sus
          licenciantes. El Servicio está protegido por derechos de autor, marcas registradas y otras
          leyes tanto de Guatemala como de países extranjeros.
        </p>
        
        <h2>6. Limitación de Responsabilidad</h2>
        <p>
          En ningún caso Mi Tortuga Online, ni sus directores, empleados, socios, agentes, proveedores o afiliados, serán responsables de daños indirectos, incidentales, especiales, consecuentes o punitivos, incluyendo, sin limitación, la pérdida de beneficios, datos, uso, buena voluntad u otras pérdidas intangibles, resultantes de tu acceso o uso o incapacidad de acceder o usar el Servicio.
        </p>

        <h2>7. Cambios</h2>
        <p>
          Nos reservamos el derecho, a nuestra sola discreción, de modificar o reemplazar
          estos Términos en cualquier momento. Lo que constituye un cambio material será
          determinado a nuestra sola discreción.
        </p>
      </div>
    </div>
  );
}
