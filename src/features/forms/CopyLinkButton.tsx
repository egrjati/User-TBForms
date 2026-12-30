import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Form } from "./form.api";

export default function CopyLinkButton({ form }: { form: Form }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(
      `${window.location.origin}/f/${form.slug}`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={form.status !== "PUBLISHED"}
      onClick={handleCopy}
    >
      {copied ? "Tersalin ✓" : "Salin link"}
    </Button>
  );
}
