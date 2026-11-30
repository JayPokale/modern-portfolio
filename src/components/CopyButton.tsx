"use client";

import { useState } from "react";

const CopyButton = ({ text }: { text: string }) => {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() =>
        navigator.clipboard?.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        })
      }
      aria-label={`Copy: ${text}`}
      className="font-mono text-[0.68rem] uppercase tracking-wider text-[#8b8fa3] border border-[#22252f] rounded-md px-2 py-1 hover:text-white hover:border-[#5f6375] transition-colors cursor-pointer"
    >
      {done ? "copied" : "copy"}
    </button>
  );
};

export default CopyButton;
