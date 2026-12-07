import { Button, type ButtonProps } from "@/components/ui/button";

interface QuoteRequestFormProps {
  children: React.ReactNode;
  defaultProduct?: string;
  defaultQuantity?: number;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
}

function buildMailtoLink(product?: string, quantity?: number): string {
  const to = "sales@roofmountshop.co.uk";
  const subject = product
    ? `Technical Quote Request — ${product}`
    : "Technical Quote Request";

  const lines = [
    "Hi RMS Team,",
    "",
    "I'd like to request a technical quote for the following:",
    "",
    product ? `Product: ${product}` : "Product: [Please specify]",
    quantity && quantity > 1 ? `Quantity: ${quantity}` : "Quantity: ",
    "",
    "Project Postcode: ",
    "Company: ",
    "Technical Requirements: ",
    "",
    "Please include delivery costs in the quotation.",
    "",
    "Kind regards,",
  ];

  const body = lines.join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function QuoteRequestForm({
  children,
  defaultProduct,
  defaultQuantity,
  variant,
  size,
  className,
}: QuoteRequestFormProps) {
  const href = buildMailtoLink(defaultProduct, defaultQuantity);

  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={href}>{children}</a>
    </Button>
  );
}

export { buildMailtoLink };
