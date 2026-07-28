import { Play, Pause, Volume2, BookOpen } from "lucide-react";
import { HighlightSegment, wordBreakdown, highlightWord } from "../data/pronunciation";
import { speak } from "../lib/speech";
import { useKaraokeSpeech, prepareKaraokeWords, KaraokeWord, useWordKaraoke } from "../lib/useKaraokeSpeech";

interface KaraokeTextReaderProps {
  text: string;
  title?: string;
}

export function KaraokeTextReader({ text, title }: KaraokeTextReaderProps) {
  const { isPlaying, currentWordIndex, currentPhonemeIndex, play, stop } = useKaraokeSpeech();
  const words = prepareKaraokeWords(text);

  const handlePlayPause = () => {
    if (isPlaying) {
      stop();
    } else {
      play(words);
    }
  };

  return (
    <div className="glass rounded-2xl p-5">
      {title && (
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-red-500" />
          <h2 className="text-lg font-black text-zinc-100">{title}</h2>
        </div>
      )}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={handlePlayPause}
          className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-500 transition-all shadow-red-glow-sm flex-shrink-0"
        >
          {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white ml-0.5" />}
        </button>
        <div>
          <div className="text-xs font-semibold text-zinc-400">
            {isPlaying ? "Reading aloud — following along" : "Press Play to read along"}
          </div>
          <div className="text-[10px] text-zinc-600">
            Words highlight as they are pronounced
          </div>
        </div>
      </div>

      <div dir="ltr" className="leading-loose text-lg text-zinc-200 select-text cursor-text font-medium text-ltr-isolate">
        {words.map((word, wi) => {
          if (!word.isWord) {
            return <span key={wi}>{word.text}</span>;
          }
          const isActive = wi === currentWordIndex;
          const isPast = wi < currentWordIndex;
          const isFuture = wi > currentWordIndex;

          return (
            <span
              key={wi}
              className={`inline-block rounded px-0.5 transition-all duration-300 ${
                isActive
                  ? "bg-red-500/20 text-red-200 scale-105"
                  : isPast
                  ? "text-zinc-400"
                  : "text-zinc-300"
              }`}
            >
              {word.segments.map((seg, si) => {
                if (seg.type === "normal") {
                  if (isActive) {
                    const phonemeIndex = getPhonemeIndexForSegment(word, si);
                    const isHighlighted = phonemeIndex !== -1 && phonemeIndex <= currentPhonemeIndex;
                    return (
                      <span
                        key={si}
                        className={`transition-all duration-200 rounded px-0.5 ${
                          isHighlighted ? "bg-red-500/40 text-red-100" : ""
                        }`}
                      >
                        {seg.text}
                      </span>
                    );
                  }
                  return <span key={si}>{seg.text}</span>;
                }
                if (seg.type === "combo") {
                  if (isActive) {
                    const phonemeIndex = getPhonemeIndexForSegment(word, si);
                    const isHighlighted = phonemeIndex !== -1 && phonemeIndex <= currentPhonemeIndex;
                    return (
                      <span
                        key={si}
                        className={`ph-combo transition-all duration-200 ${
                          isHighlighted ? "bg-gold-500/40 text-gold-300 scale-110" : ""
                        }`}
                        title={seg.sound}
                      >
                        {seg.text}
                      </span>
                    );
                  }
                  return <span key={si} className="ph-combo" title={seg.sound}>{seg.text}</span>;
                }
                if (seg.type === "nasal") {
                  if (isActive) {
                    const phonemeIndex = getPhonemeIndexForSegment(word, si);
                    const isHighlighted = phonemeIndex !== -1 && phonemeIndex <= currentPhonemeIndex;
                    return (
                      <span
                        key={si}
                        className={`ph-nasal transition-all duration-200 ${
                          isHighlighted ? "bg-violet-500/40 text-violet-200 scale-110" : ""
                        }`}
                        title={seg.sound}
                      >
                        {seg.text}
                      </span>
                    );
                  }
                  return <span key={si} className="ph-nasal" title={seg.sound}>{seg.text}</span>;
                }
                return (
                  <span
                    key={si}
                    className="text-blue-400/70 bg-blue-400/10 rounded px-0.5 line-through decoration-blue-400/40"
                    title="Silent letter — not pronounced"
                  >
                    {seg.text}
                  </span>
                );
              })}
            </span>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-4 mt-4 text-[10px] text-zinc-600">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded inline-block bg-gold-500/30 border border-gold-500/50" />
          Letter combo (one sound)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded inline-block bg-violet-500/30 border border-violet-500/50" />
          Nasal sound
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded inline-block bg-blue-400/20 border border-blue-400/40" />
          Silent letter
        </span>
      </div>
    </div>
  );
}

function getPhonemeIndexForSegment(word: KaraokeWord, segmentIndex: number): number {
  let phonemeIdx = 0;
  for (let si = 0; si < segmentIndex; si++) {
    const seg = word.segments[si];
    if (seg.type !== "normal" && seg.type !== "silent") {
      phonemeIdx++;
    } else if (seg.type === "normal" && !seg.text.match(/^[\s]+$/)) {
      phonemeIdx++;
    }
  }
  return phonemeIdx;
}

interface WordKaraokeCardProps {
  word: string;
  autoPlay?: boolean;
}

export function WordKaraokeCard({ word, autoPlay }: WordKaraokeCardProps) {
  const { isPlaying, activePhonemeIndex, play, stop } = useWordKaraoke();
  const breakdown = wordBreakdown(word);
  const segments = breakdown.segments;
  const explanation = breakdown.explanation;

  const handlePlay = () => {
    if (isPlaying) {
      stop();
    } else {
      play(word);
    }
  };

  return (
    <div className="glass rounded-2xl p-5 border border-zinc-700/60">
      <div className="flex items-center justify-between mb-3">
        <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider">
          Word pronunciation
        </div>
        <button
          onClick={handlePlay}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-500 transition-colors"
        >
          <Volume2 className="w-3.5 h-3.5" />
          {isPlaying ? "Playing..." : "Pronounce"}
        </button>
      </div>

      <div dir="ltr" className="text-2xl sm:text-3xl font-black mb-3 flex flex-wrap gap-0.5 items-center text-ltr-isolate">
        {segments.map((seg, i) => {
          const isPhonemeActive = activePhonemeIndex !== null && i <= activePhonemeIndex;
          if (seg.type === "normal") {
            return (
              <span
                key={i}
                className={`transition-all duration-200 rounded px-0.5 ${
                  isPhonemeActive ? "bg-red-500/30 text-red-200 scale-110" : "text-zinc-200"
                }`}
              >
                {seg.text}
              </span>
            );
          }
          if (seg.type === "combo") {
            return (
              <span
                key={i}
                className={`ph-combo transition-all duration-200 ${
                  isPhonemeActive ? "bg-gold-500/40 text-gold-300 scale-110" : ""
                }`}
                title={seg.sound}
              >
                {seg.text}
              </span>
            );
          }
          if (seg.type === "nasal") {
            return (
              <span
                key={i}
                className={`ph-nasal transition-all duration-200 ${
                  isPhonemeActive ? "bg-violet-500/40 text-violet-200 scale-110" : ""
                }`}
                title={seg.sound}
              >
                {seg.text}
              </span>
            );
          }
          return (
            <span
              key={i}
              className="text-blue-400/70 bg-blue-400/10 rounded px-0.5 line-through decoration-blue-400/40 transition-all duration-200"
              title="Silent letter — not pronounced"
            >
              {seg.text}
            </span>
          );
        })}
      </div>

      <p className="text-xs text-zinc-400 bg-black rounded-lg p-2.5 mb-2">{explanation}</p>

      <div className="flex flex-wrap gap-4 text-[10px] text-zinc-600">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded inline-block bg-gold-500/30 border border-gold-500/50" />
          Letter combo
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded inline-block bg-violet-500/30 border border-violet-500/50" />
          Nasal
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded inline-block bg-blue-400/20 border border-blue-400/40" />
          Silent
        </span>
      </div>
    </div>
  );
}

export function KaraokeWordDisplay({ word }: { word: string }) {
  const segments = highlightWord(word);
  return (
    <span dir="ltr" className="inline-flex flex-wrap gap-0.5 text-2xl font-black text-ltr-isolate">
      {segments.map((seg, i) => {
        if (seg.type === "normal") return <span key={i} className="text-zinc-200">{seg.text}</span>;
        if (seg.type === "combo") return <span key={i} className="ph-combo" title={seg.sound}>{seg.text}</span>;
        if (seg.type === "nasal") return <span key={i} className="ph-nasal" title={seg.sound}>{seg.text}</span>;
        return <span key={i} className="text-blue-400/70 line-through decoration-blue-400/40" title="Silent letter">{seg.text}</span>;
      })}
    </span>
  );
}
