import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does the AI agent make trading decisions?",
    answer: "The agent operates strictly based on the rules you define. It analyzes market data in real-time and executes trades only when your specific conditions (e.g., RSI levels, moving average crossovers) are met. It does not make independent decisions outside of your configured strategy.",
  },
  {
    question: "Is my wallet and funds secure?",
    answer: "Yes. Neurachain is non-custodial, meaning we never have access to your private keys or funds. You connect your wallet via a secure protocol, and all trades are executed directly from your wallet on the DEX. You retain full control at all times.",
  },
  {
    question: "Which exchanges are supported?",
    answer: "We currently support Hyperliquid and Aster for perpetuals trading. We are actively working on integrating more DEXs and will announce them as they become available.",
  },
  {
    question: "Can I customize the trading rules?",
    answer: "Absolutely. Our platform offers a comprehensive rule engine that allows you to set detailed parameters for entries, exits, stop-losses, take-profits, position sizing, and more. The Pro plan offers even more advanced and granular rule customization.",
  },
  {
    question: "What happens if I want to stop the agent?",
    answer: "You can pause or stop your agent at any time with a single click from your dashboard. When stopped, the agent will cease all activity and will not open any new positions. You can then manage any open positions manually or restart the agent later.",
  },
];

export const FaqSection = () => {
  return (
    <section className="py-24 sm:py-32 bg-surface-secondary">
      <div className="container max-w-3xl mx-auto">
        <div className="text-center">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">
            FAQ
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
            Common Questions
          </h2>
        </div>
        <Accordion type="single" collapsible className="w-full mt-12">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-background border-b-0 mb-3 rounded-lg shadow-level-1 px-6">
              <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-secondary text-base pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};