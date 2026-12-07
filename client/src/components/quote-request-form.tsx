import { Button, type ButtonProps } from "@/components/ui/button";

interface QuoteRequestFormProps {
  children: React.ReactNode;
  defaultProduct?: string;
  defaultQuantity?: number;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
}

export default function QuoteRequestForm({
  children,
  defaultProduct,
  defaultQuantity,
  variant,
  size,
  className,
}: QuoteRequestFormProps) {
  const search = new URLSearchParams();
  if (defaultProduct) search.set("product", defaultProduct);
  if (defaultQuantity) search.set("quantity", String(defaultQuantity));
  const query = search.toString();
  const href = query ? `/request-quote?${query}` : "/request-quote";

  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={href}>{children}</a>
    </Button>
  );
}
