import { useState } from "react";

interface Props {
  onInsert: (char: string) => void;
}

const GERMAN_CHARS = [
  { char: "ä", label: "a-umlaut" },
  { char: "ö", label: "o-umlaut" },
  { char: "ü", label: "u-umlaut" },
  { char: "ß", label: "eszett" },
  { char: "Ä", label: "A-umlaut" },
  { char: "Ö", label: "O-umlaut" },
  { char: "Ü", label: "U-umlaut" },
];

export default function GermanCharKeyboard({ onInsert }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex items-center justify-center gap-2 mt-3">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all"
        style={{
          background: "rgba(184,169,232,0.08)",
          border: "1px solid rgba(184,169,232,0.15)",
          color: "rgba(184,169,232,0.6)",
        }}
      >
        {expanded ? "Hide" : "äöüß"}
      </button>

      {expanded && (
        <div className="flex items-center gap-1 animate-fade-in">
          {GERMAN_CHARS.map(({ char, label }) => (
            <button
              key={char}
              type="button"
              onClick={() => onInsert(char)}
              title={label}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-sm font-bold transition-all hover:scale-110"
              style={{
                background: "rgba(184,169,232,0.1)",
                border: "1px solid rgba(184,169,232,0.2)",
                color: "#D4CCF7",
              }}
            >
              {char}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
