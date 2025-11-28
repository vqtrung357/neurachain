import { Check, Circle } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Starter",
    price: "$29",
    features: [
      { text: "1 Active Agent", included: true },
      { text: "Basic Rule Engine", included: true },
      { text: "Dashboard Access", included: true },
      { text: "Email Support", included: true },
      { text: "Advanced Analytics", included: false },
      { text: "Priority Execution", included: false },
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$99",
    features: [
      { text: "5 Active Agents", included: true },
      { text: "Advanced Rule Engine", included: true },
      { text: "Pro Dashboard + Analytics", included: true },
      { text: "Priority Support", included: true },
      { text: "API Access", included: true },
      { text: "Priority Execution", included: true },
    ],
    cta: "Choose Pro",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$299",
    features: [
      { text: "Unlimited Agents", included: true },
      { text: "Custom Rule Logic", included: true },
      { text: "White-label Dashboard", included: true },
      { text: "Dedicated Support", included: true },
      { text: "Unlimited Volume", included: true },
      { text: "Custom Integrations", included: true },
    ],
    cta: "Contact Us",
    popular: false,
  },
];

export const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 sm:py-32 bg-surface-secondary">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">
            Pricing
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
            Choose Your Trading Tier
          </h2>
          <p className="mt-4 text-secondary">
            All plans include core agent functionality. Scale as you grow.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {tiers.map((tier) => (
            <Card key={tier.name} className={cn("p-8 shadow-level-2 relative", tier.popular && "border-2 border-primary scale-105")}>
              {tier.popular && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold uppercase px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <CardHeader className="p-0 text-center">
                <CardTitle className="text-xl font-semibold">{tier.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent className="p-0 mt-8">
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature.text} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-primary" />
                      ) : (
                        <Circle className="w-5 h-5 text-muted" />
                      )}
                      <span className={cn(!feature.included && "text-muted")}>{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-0 mt-8">
                <Button className="w-full font-semibold" variant={tier.popular ? "default" : "outline"}>
                  {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};