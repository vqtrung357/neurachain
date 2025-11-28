import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const steps = [
  {
    number: "01",
    title: "Connect Wallet",
    description: "Link your wallet securely. Non-custodial — you maintain full control of your funds at all times.",
  },
  {
    number: "02",
    title: "Configure Rules",
    description: "Set your trading parameters, risk limits, and strategy preferences. Define exactly how your agent should behave.",
  },
  {
    number: "03",
    title: "Deploy Agent",
    description: "Activate your agent and monitor performance from the dashboard. Adjust rules anytime, pause or stop instantly.",
  },
];

export const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-surface-secondary">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">
            Process
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
            Three Steps to Automated Trading
          </h2>
        </div>

        <div className="relative mt-16">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-primary/20 hidden md:block" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((step) => (
              <Card key={step.number} className="text-center p-8 shadow-level-2">
                <CardHeader className="p-0 items-center">
                  <div className="w-16 h-16 bg-background border-4 border-primary/20 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-primary">{step.number}</span>
                  </div>
                  <CardTitle className="text-xl font-semibold">{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-2">
                  <p className="text-secondary">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};