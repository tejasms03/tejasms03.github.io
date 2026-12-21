import React, { useState } from "react";

export default function EmailCopy({ email = "TM4715@nyu.edu" }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      console.error("clipboard write failed:", err);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="text-[17px] font-medium text-[var(--pale)] underline decoration-[var(--ring)] underline-offset-4 transition-colors hover:decoration-[var(--pale)]"
      >
        {email}
      </a>
      <button
        onClick={copy}
        aria-label={`Copy ${email} to the clipboard`}
        className="cursor-pointer rounded-full border border-[var(--ring)] px-3 py-1 text-[12.5px] font-semibold text-[var(--dim)] transition-colors hover:border-[var(--pale)] hover:text-[var(--pale)]"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
