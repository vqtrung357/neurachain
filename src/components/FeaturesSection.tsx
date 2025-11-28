import { BrainCircuit, ShieldCheck, LayoutGrid, Network } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { MicrochipPattern } from "./MicrochipPattern";

const features = [
  {
    icon: <BrainCircuit className="w-6 h-6 text-primary" />,
    title: "AI Agent Engine",
    description: "Intelligent agents that analyze markets and execute trades based on your configured strategies. No manual intervention required.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-primary" />,
    title: "Strict Rule System",
    description: "Define precise parameters — stop losses, position sizes, entry conditions. The agent never deviates from your rules.",
  },
  {
    icon: <LayoutGrid className="w-6 h-6 text-primary" />,
    title: "Pro Dashboard",
    description: "Real-time monitoring of all positions, P&L tracking, agent activity logs, and granular control over every parameter.",
  },
  {
    icon: <Network className="w-6 h-6 text-primary" />,
    title: "Multi-DEX Routing",
    description: "Unified interface for Hyperliquid, Aster, and upcoming exchanges. Switch between venues seamlessly.",
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">
            Capabilities
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
            Built for Serious Traders
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <Card key={feature.title} className="relative p-6 shadow-level-1 hover:shadow-level-2 hover:-translate-y-1 transition-all duration-300 ease-in-out hover:border-primary/20 overflow-hidden">
              <MicrochipPattern id={`feature-pattern-${i}`} className="absolute -right-1/4 -top-1/4 h-1/2 w-1/2 opacity-10" />
              <div className="relative">
                <CardHeader className="p-0">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-2">
                  <p className="text-secondary">{feature.description}</p>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};