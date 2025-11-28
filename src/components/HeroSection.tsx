import { Button } from "./ui/button";
import { ChevronDown } from "lucide-react";
import { MicrochipPattern } from "./MicrochipPattern";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-[72px] overflow-hidden">
      <MicrochipPattern id="hero-pattern" className="opacity-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,102,255,0.06)_0%,_transparent_60%)]" />
      
      <div className="relative z-10 container text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-medium uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          AI-Powered Trading Infrastructure
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight max-w-4xl mx-auto">
          Autonomous Trading Agents for Perpetual DEXs
        </h1>
        <p className="mt-6 text-lg text-secondary max-w-2xl mx-auto">
          Deploy intelligent agents with strict rule engines. Trade on Hyperliquid and Aster with precision, transparency, and full control.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="font-semibold shadow-accent-glow px-8 py-6">
            Start Trading
          </Button>
          <Button size="lg" variant="outline" className="font-semibold px-8 py-6">
            View Documentation
          </Button>
        </div>
        <div className="mt-16 text-sm text-muted-foreground">
          <span className="uppercase tracking-widest">Supported on</span>
          <div className="flex items-center justify-center gap-8 mt-4 grayscale opacity-60">
            <span className="font-semibold text-lg">Hyperliquid</span>
            <span className="font-semibold text-lg">Aster</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <ChevronDown className="w-6 h-6 text-primary animate-bounce" />
      </div>
    </section>
  );
};