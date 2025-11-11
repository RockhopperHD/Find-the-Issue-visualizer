import React, { useState, useMemo, useEffect } from 'react';
import type { SentenceData } from '../types';

interface SentenceRendererProps {
  data: SentenceData;
  onComplete: () => void;
  isPlayMode: boolean;
  onCorrectWord: () => void;
  onIncorrectWordClick: () => void;
}

const SentenceRenderer: React.FC<SentenceRendererProps> = ({ data, onComplete, isPlayMode, onCorrectWord, onIncorrectWordClick }) => {
  const { brokenHtml, incorrectToCorrectMap, allIncorrectWordsInSentence } = data;
  const [foundWords, setFoundWords] = useState<Set<string>>(new Set());
  const [shakeWord, setShakeWord] = useState<string | null>(null);
  const [wronglyClickedWord, setWronglyClickedWord] = useState<string | null>(null);
  const [wronglyClickedTimestamp, setWronglyClickedTimestamp] = useState<number>(0);


  useEffect(() => {
    // Reset state when data changes (new sentence)
    setFoundWords(new Set());
    setShakeWord(null);
    setWronglyClickedWord(null);
  }, [data]);

  useEffect(() => {
    if (allIncorrectWordsInSentence.length > 0 && foundWords.size === allIncorrectWordsInSentence.length) {
      onComplete();
    } else if (allIncorrectWordsInSentence.length === 0) {
      onComplete();
    }
  }, [foundWords, allIncorrectWordsInSentence, onComplete]);
  
  const handleWordClick = (word: string) => {
    if (incorrectToCorrectMap[word]) {
      setFoundWords(prev => new Set(prev).add(word));
      onCorrectWord();
    } else {
      onIncorrectWordClick();
      setWronglyClickedWord(word);
      setWronglyClickedTimestamp(Date.now());
      setTimeout(() => {
        setWronglyClickedWord(null)
      }, 500);
    }
  };

  const sentenceParts = useMemo(() => {
    if (!isPlayMode) {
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
    } else {
        // Play Mode: intelligent splitting for multi-word phrases
        const plainText = brokenHtml.replace(/<\/?span>/g, '');
        if (allIncorrectWordsInSentence.length === 0) {
            return plainText; // Or render all words as clickable correct words
        }

        const incorrectWordsSet = new Set(allIncorrectWordsInSentence);
        // Escape special regex characters in words
        const escapedWords = allIncorrectWordsInSentence.map(w => w.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));
        const regex = new RegExp(`(${escapedWords.join('|')})`, 'g');
        const parts = plainText.split(regex).filter(Boolean);

        let partIndex = 0;
        return parts.map((part, index) => {
            if (incorrectWordsSet.has(part)) {
                // This is a target incorrect word/phrase
                const incorrectWord = part;
                const isFound = foundWords.has(incorrectWord);
                const correctWord = incorrectToCorrectMap[incorrectWord];
                return (
                    <span
                        key={`incorrect-${index}`}
                        onClick={() => !isFound && handleWordClick(incorrectWord)}
                        className={`font-semibold rounded-md px-1 py-0.5 transition-all duration-300 ease-in-out
                        ${isFound
                            ? 'text-green-400 cursor-default'
                            : 'text-gray-200 cursor-pointer hover:bg-gray-700/50 underline decoration-dotted'
                        }`}
                    >
                        {isFound ? correctWord : incorrectWord}
                    </span>
                );
            } else {
                // This is a chunk of correct text, make each word clickable
                const subParts = part.split(/(\s+|[.,?!])/g).filter(Boolean);
                return subParts.map((subPart, subIndex) => {
                    const isWord = /[a-zA-Z0-9']/.test(subPart) && !/^\s+$/.test(subPart);
                    if (!isWord) {
                        return <span key={`nonword-${index}-${subIndex}`}>{subPart}</span>;
                    }
                    const wordKey = `${subPart}-${partIndex++}`;
                    return (
                        <span
                            key={wordKey}
                            onClick={() => handleWordClick(subPart)}
                            className={`font-semibold rounded-md px-1 py-0.5 transition-all duration-300 ease-in-out cursor-pointer hover:bg-gray-700/50 underline decoration-dotted
                            ${wronglyClickedWord === subPart ? 'text-red-400' : 'text-gray-200'}
                            `}
                        >
                            {subPart}
                        </span>
                    );
                });
            }
        });
    }
  }, [brokenHtml, foundWords, incorrectToCorrectMap, shakeWord, isPlayMode, wronglyClickedWord, wronglyClickedTimestamp]);

  return (
    <p className="text-2xl md:text-3xl leading-relaxed text-center text-gray-200">
      {sentenceParts}
    </p>
  );
};

export default SentenceRenderer;