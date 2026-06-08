"use client";

import { useEffect, useState } from "react";

const text = `
> booting portfolio.exe...

Loading developer profile...

✓ Name: Jade Ramírez
✓ Role: Software Engineer
✓ Location: Ecuador
✓ Status: Available for opportunities

Analyzing profile...

✓ Full Stack Developer
✓ Mobile Developer
✓ Database Designer

Interesting facts found:

→ Built systems for SOLCA
→ Developed cemetery management software
→ Created survey management platforms
→ Experience with enterprise applications
→ Passionate about Artificial Intelligence
→ Learning Software Architecture

Current mission:

"Building technology that solves real-world problems."

System ready...
`;

export default function Terminal() {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setDisplayedText(text.substring(0, i));
      i++;

      if (i > text.length) {
        clearInterval(interval);
      }
    }, 25);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 px-6">

      <div className="max-w-5xl mx-auto">

        <h2 className="text-center text-5xl font-black mb-12">
          <span className="gradient-text">
            🤖 AI Developer Scan
          </span>
        </h2>

        <div
          className="
          bg-black/70
          border
          border-purple-500/40
          rounded-3xl
          overflow-hidden
          shadow-[0_0_40px_rgba(168,85,247,0.3)]
        "
        >
          <div className="bg-zinc-900 px-6 py-4 flex gap-3">
            <div className="w-4 h-4 rounded-full bg-red-500" />
            <div className="w-4 h-4 rounded-full bg-yellow-500" />
            <div className="w-4 h-4 rounded-full bg-green-500" />
          </div>

          <div className="p-8 min-h-[450px]">
            <pre
              className="
                text-green-400
                whitespace-pre-wrap
                text-lg
                leading-8
                font-mono
              "
            >
              {displayedText}
              <span className="animate-pulse">█</span>
            </pre>
          </div>
        </div>

      </div>

    </section>
  );
}