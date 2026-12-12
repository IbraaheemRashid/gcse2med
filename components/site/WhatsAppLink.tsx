import { buttonClasses } from "@/components/ui/Button";
import { site } from "@/content/site";

/**
 * "Message us on WhatsApp". Renders nothing until a number is set in
 * NEXT_PUBLIC_WHATSAPP_NUMBER, so it can ship before the number exists.
 */
export function WhatsAppLink({
  className = "",
  children = "Message us on WhatsApp",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  if (!site.whatsapp) return null;
  const text = "Hi, I’d like a free chat about GCSE tutoring for my child.";
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses({ variant: "secondary", className })}
    >
      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
      {children}
    </a>
  );
}
