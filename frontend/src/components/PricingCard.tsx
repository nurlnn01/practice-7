
import Button from "./Button";
import Badge from "./Badge";

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export default function PricingCard({
  name,
  price,
  period,
  description,
  features,
  highlighted = false,
}: PricingCardProps) {
  return (
    <article
      className={
        highlighted
          ? "rounded-2xl border border-emerald-600 bg-emerald-600 p-8 text-white shadow-xl"
          : "rounded-2xl border border-slate-200 bg-white p-8 text-slate-900 shadow-sm"
      }
    >
      {highlighted && (
        <div className="mb-4">
          <Badge>Most Popular</Badge>
        </div>
      )}

      <h3 className="text-xl font-bold">{name}</h3>

      <p className={`mt-3 text-sm ${highlighted ? "text-emerald-100" : "text-slate-500"}`}>
        {description}
      </p>

      <p className="mt-6 flex items-baseline gap-2">
        <span className="text-4xl font-bold">{price}</span>
        <span className={highlighted ? "text-emerald-100" : "text-slate-500"}>
          / {period}
        </span>
      </p>

      <ul className="my-8 space-y-4">
        {features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <span aria-hidden="true">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className={highlighted ? "[&>a]:border-white [&>a]:bg-white [&>a]:text-emerald-700 [&>a:hover]:bg-emerald-50" : ""}>
        <Button href="#contact" variant={highlighted ? "primary" : "secondary"}>
          Choose Plan
        </Button>
      </div>
    </article>
  );
}
