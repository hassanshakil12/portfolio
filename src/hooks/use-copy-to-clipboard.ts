import { useState } from "react";

export function useCopyToClipboard(resetDelay = 1800) {
  const [copied, setCopied] = useState(false);

  async function copyToClipboard(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, resetDelay);

      return true;
    } catch {
      setCopied(false);
      return false;
    }
  }

  return { copied, copyToClipboard };
}
