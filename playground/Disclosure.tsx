import { useState, type ReactNode } from "react";

interface DisclosureProps {
  summary: string;
  children: ReactNode;
}

// Follows the ARIA APG Disclosure pattern:
// https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
export default function Disclosure({ summary, children }: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = `disclosure-content-${summary.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <div>
      <button
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((v) => !v)}
      >
        {isOpen ? "▼" : "▶"} {summary}
      </button>
      {isOpen && <div id={contentId}>{children}</div>}
    </div>
  );
}