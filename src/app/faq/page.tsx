import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "FAQ - Mi Tortuga Online",
    description: "Find answers to common questions.",
};

const faqs = [
  {
    question: "What is your return policy?",
    answer:
      "We accept returns within 30 days of purchase for most items. Live animals have a special 7-day health guarantee. Please see our full return policy for details.",
  },
  {
    question: "How do you ship live animals?",
    answer:
      "We use specialized, temperature-controlled packaging and work with trusted carriers to ensure your new pet arrives safely and quickly. We only ship on certain days to avoid weekend delays.",
  },
  {
    question: "Do you offer a health guarantee?",
    answer:
      "Yes, all our live animals come with a 7-day health guarantee. We ask that you follow our care guide and contact us immediately if you notice any issues.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Absolutely! Once your order ships, you will receive an email with a tracking number. You can also find tracking information in your account's order history.",
  },
   {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and direct bank transfers. All payments are processed securely.",
  },
];

export default function FaqPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Have a question? We&apos;ve got answers.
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
