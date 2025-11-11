
import React, { useState, useMemo, useEffect } from 'react';
import type { SentenceData } from '../types';

interface SentenceRendererProps {
  data: SentenceData;
  onComplete: () => void;
}

const SentenceRenderer: React.FC<SentenceRendererProps> = ({ data, onComplete }) => {
  const { brokenHtml, incorrectToCorrectMap, allIncorrectWordsInSentence } = data;
  const [foundWords, setFoundWords] = useState<Set<string>>(new Set());
  const [shakeWord, setShakeWord] = useState<string | null>(null);

  useEffect(() => {
    if (foundWords.size === allIncorrectWordsInSentence.length) {
      onComplete();
    }
  }, [foundWords, allIncorrectWordsInSentence, onComplete]);
  
  const handleWordClick = (word: string) => {
    if (incorrectToCorrectMap[word]) {
      setFoundWords(prev => new Set(prev).add(word));
    } else {
      // Logic for non-incorrect words (optional)
      setShakeWord(word);
      setTimeout(() => setShakeWord(null), 500);
    }
  };

  const sentenceParts = useMemo(() => {
    const parts = brokenHtml.split(/(<span>.*?<\/span>)/g).filter(part => part);
    
    return parts.map((part, index) => {
      if (part.startsWith('<span>')) {
        const incorrectWord = part.replace(/<\/?span>/g, '');
        const isFound = foundWords.has(incorrectWord);
        const correctWord = incorrectToCorrectMap[incorrectWord];

        return (
          <span
            key={`${incorrectWord}-${index}`}
            onClick={() => !isFound && handleWordClick(incorrectWord)}
            className={`font-semibold rounded-md px-1 py-0.5 transition-all duration-300 ease-in-out
              ${isFound 
                ? 'text-green-400 cursor-default' 
                : 'text-red-400 bg-red-900/40 cursor-pointer hover:bg-red-900/70 underline decoration-dotted'
              }
              ${shakeWord === incorrectWord ? 'animate-shake' : ''}
            `}
          >
            {isFound ? correctWord : incorrectWord}
          </span>
        );
      }
      return <span key={`text-${index}`}>{part}</span>;
    });
  }, [brokenHtml, foundWords, incorrectToCorrectMap, shakeWord]);

  return (
    <p className="text-2xl md:text-3xl leading-relaxed text-center text-gray-200">
      {sentenceParts}
    </p>
  );
};

export default SentenceRenderer;
