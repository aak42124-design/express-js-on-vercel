import { useState, useRef, useCallback, useEffect } from "react";
import { speak, stopSpeaking } from "./speech";
import { splitSentence, isWordToken, cleanToken, wordToTimedPhonemes, TimedPhoneme, highlightWord, HighlightSegment } from "../data/pronunciation";

export interface KaraokeState {
  isPlaying: boolean;
  currentWordIndex: number;
  currentPhonemeIndex: number;
  highlightedWordIndices: number[];
  phonemeProgress: number;
}

export interface KaraokeWord {
  text: string;
  isWord: boolean;
  segments: HighlightSegment[];
  timedPhonemes: TimedPhoneme[];
}

export interface WordKaraokeResult {
  segments: HighlightSegment[];
  activePhonemeIndex: number | null;
}

export function useKaraokeSpeech() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);
  const [currentPhonemeIndex, setCurrentPhonemeIndex] = useState(-1);
  const [phonemeProgress, setPhonemeProgress] = useState(0);
  const [highlightedWordIndices, setHighlightedWordIndices] = useState<number[]>([]);
  const queueRef = useRef<string[]>([]);
  const indexRef = useRef(0);
  const cancelledRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const playWords = useCallback((words: string[], wordObjs: KaraokeWord[], startIndex: number = 0) => {
    if (startIndex >= words.length) {
      setIsPlaying(false);
      setCurrentWordIndex(-1);
      setCurrentPhonemeIndex(-1);
      setPhonemeProgress(0);
      setHighlightedWordIndices([]);
      return;
    }

    if (cancelledRef.current) return;

    const wordText = words[startIndex];
    const wordObj = wordObjs[startIndex];

    indexRef.current = startIndex;
    setCurrentWordIndex(startIndex);
    setCurrentPhonemeIndex(0);
    setPhonemeProgress(0);
    setHighlightedWordIndices((prev) => [...prev, startIndex]);

    if (wordObj.isWord && wordObj.timedPhonemes.length > 0) {
      const timedPhonemes = wordObj.timedPhonemes;
      let elapsed = 0;
      for (let i = 0; i < timedPhonemes.length; i++) {
        const timerId = window.setTimeout(() => {
          if (cancelledRef.current) return;
          setCurrentPhonemeIndex(i);
          setPhonemeProgress((i + 1) / timedPhonemes.length);
        }, elapsed);
        timersRef.current.push(timerId);
        elapsed += timedPhonemes[i].duration;
      }
      const totalDuration = timedPhonemes.reduce((sum, p) => sum + p.duration, 0);
      const nextTimer = window.setTimeout(() => {
        if (cancelledRef.current) return;
        playWords(words, wordObjs, startIndex + 1);
      }, totalDuration + 80);
      timersRef.current.push(nextTimer);
    } else {
      const nextTimer = window.setTimeout(() => {
        if (cancelledRef.current) return;
        playWords(words, wordObjs, startIndex + 1);
      }, 350);
      timersRef.current.push(nextTimer);
    }

    const cleaned = cleanToken(wordText);
    if (cleaned) {
      speak(cleaned, { rate: 0.75 });
    }
  }, []);

  const play = useCallback((words: KaraokeWord[]) => {
    stopSpeaking();
    clearTimers();
    cancelledRef.current = false;

    const wordTexts = words.map(w => w.text);
    queueRef.current = wordTexts;
    setIsPlaying(true);
    setHighlightedWordIndices([]);

    playWords(wordTexts, words, 0);
  }, [playWords, clearTimers]);

  const stop = useCallback(() => {
    cancelledRef.current = true;
    clearTimers();
    stopSpeaking();
    setIsPlaying(false);
    setCurrentWordIndex(-1);
    setCurrentPhonemeIndex(-1);
    setPhonemeProgress(0);
    setHighlightedWordIndices([]);
  }, [clearTimers]);

  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      clearTimers();
      stopSpeaking();
    };
  }, [clearTimers]);

  return {
    isPlaying,
    currentWordIndex,
    currentPhonemeIndex,
    phonemeProgress,
    highlightedWordIndices,
    play,
    stop,
  };
}

export function prepareKaraokeWords(text: string): KaraokeWord[] {
  const tokens = splitSentence(text);
  return tokens.map((token) => {
    const isWord = isWordToken(token);
    const cleaned = cleanToken(token);
    const segments = isWord && cleaned ? highlightWord(cleaned) : [{ text: token, type: "normal" as const }];
    const timedPhonemes = isWord && cleaned ? wordToTimedPhonemes(cleaned) : [];
    return { text: token, isWord, segments, timedPhonemes };
  });
}

export function useWordKaraoke() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePhonemeIndex, setActivePhonemeIndex] = useState<number | null>(null);
  const [phonemeProgress, setPhonemeProgress] = useState(0);
  const cancelledRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const play = useCallback((word: string) => {
    stopSpeaking();
    clearTimers();
    cancelledRef.current = false;

    const timedPhonemes = wordToTimedPhonemes(word);
    setIsPlaying(true);
    setActivePhonemeIndex(0);
    setPhonemeProgress(0);

    let elapsed = 0;
    for (let i = 0; i < timedPhonemes.length; i++) {
      const timerId = window.setTimeout(() => {
        if (cancelledRef.current) return;
        setActivePhonemeIndex(i);
        setPhonemeProgress((i + 1) / timedPhonemes.length);
      }, elapsed);
      timersRef.current.push(timerId);
      elapsed += timedPhonemes[i].duration;
    }

    const endTimer = window.setTimeout(() => {
      if (!cancelledRef.current) {
        setIsPlaying(false);
        setActivePhonemeIndex(null);
        setPhonemeProgress(1);
      }
    }, elapsed + 100);
    timersRef.current.push(endTimer);

    speak(word, { rate: 0.75 });
  }, [clearTimers]);

  const stop = useCallback(() => {
    cancelledRef.current = true;
    clearTimers();
    stopSpeaking();
    setIsPlaying(false);
    setActivePhonemeIndex(null);
    setPhonemeProgress(0);
  }, [clearTimers]);

  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      clearTimers();
      stopSpeaking();
    };
  }, [clearTimers]);

  return { isPlaying, activePhonemeIndex, phonemeProgress, play, stop };
}
