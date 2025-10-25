import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Preguntas Frecuentes - Mi Tortuga Online",
    description: "Encuentra respuestas a las preguntas más comunes.",
};

const faqs = [
  {
    question: "¿Cuál es su política de devoluciones?",
    answer:
      "Aceptamos devoluciones de la mayoría de los artículos dentro de los 30 días posteriores a la compra. Los animales vivos tienen una garantía especial de salud de 7 días. Por favor, consulta nuestra política de devoluciones completa para más detalles.",
  },
  {
    question: "¿Cómo envían los animales vivos?",
    answer:
      "Utilizamos embalajes especializados con control de temperatura y trabajamos con transportistas de confianza para garantizar que tu nueva mascota llegue de forma segura y rápida. Solo realizamos envíos en días específicos para evitar retrasos de fin de semana.",
  },
  {
    question: "¿Ofrecen garantía de salud?",
    answer:
      "Sí, todos nuestros animales vivos vienen con una garantía de salud de 7 días. Te pedimos que sigas nuestra guía de cuidados y nos contactes de inmediato si notas algún problema.",
  },
  {
    question: "¿Puedo rastrear mi pedido?",
    answer:
      "¡Por supuesto! Una vez que tu pedido sea enviado, recibirás un correo electrónico con un número de seguimiento. También puedes encontrar la información de seguimiento en el historial de pedidos de tu cuenta.",
  },
   {
    question: "¿Qué métodos de pago aceptan?",
    answer:
      "Aceptamos todas las principales tarjetas de crédito (Visa, MasterCard, American Express), PayPal y transferencias bancarias directas. Todos los pagos se procesan de forma segura.",
  },
];

export default function FaqPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">
            Preguntas Frecuentes
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            ¿Tienes una pregunta? Nosotros tenemos las respuestas.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-lg text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
