import { Button } from "./ui/button";
import { MicrochipPattern } from "./MicrochipPattern";

export const CtaBanner = () => {
  return (
    <section className="relative bg-primary text-primary-foreground overflow-hidden">
      <MicrochipPattern id="cta-pattern" className="opacity-10" />
      <div className="relative container text-center py-20">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Ready to Automate Your Trading?
        </h2>
        <p className="mt-4 text-lg text-primary-foreground/80 max-w-xl mx-auto">
          Deploy your first AI agent in minutes and take control of your strategy.
        </p>
        <Button
          size="lg"
          className="mt-8 font-semibold bg-background text-primary hover:bg-background/90 px-8 py-6"
        >
          Launch App
        </Button>
      </div>
    </section>
  );
};