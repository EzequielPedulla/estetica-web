import { ReactNode } from "react";
import Button from "./Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type WhatsAppButtonProps = {
  message: string;
  variant?: "primary" | "outline";
  className?: string;
  children: ReactNode;
};

export default function WhatsAppButton({
  message,
  variant = "primary",
  className,
  children,
}: WhatsAppButtonProps) {
  return (
    <Button
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      compact
      className={className}
    >
      {children}
    </Button>
  );
}
