export enum JsonType {
  Type1 = "Type1",
  Type2 = "Type2",
}

export interface JsonData1 {
  sentence_original: string[];
  sentence_spanned: string[];
  word: string[];
  incorrect: string[];
  sentence_broken: string[];
}

export interface JsonData2 {
  sentence_original: string[];
  sentence_spanned: string[];
  words: {
    word: string[];
    incorrect: string[];
  };
  sentence_broken: string[];
}

export interface SentenceData {
  id: number;
  brokenHtml: string;
  originalSentence: string;
  incorrectToCorrectMap: Record<string, string>;
  allIncorrectWordsInSentence: string[];
}

export interface ActivityData {
  sentences: SentenceData[];
}

export function isJsonData1(data: any): data is JsonData1 {
  return (
    data &&
    Array.isArray(data.sentence_original) &&
    Array.isArray(data.sentence_spanned) &&
    Array.isArray(data.word) &&
    Array.isArray(data.incorrect) &&
    Array.isArray(data.sentence_broken) &&
    data.word.length === data.incorrect.length
  );
}

export function isJsonData2(data: any): data is JsonData2 {
  return (
    data &&
    Array.isArray(data.sentence_original) &&
    Array.isArray(data.sentence_spanned) &&
    typeof data.words === 'object' &&
    data.words !== null &&
    Array.isArray(data.words.word) &&
    Array.isArray(data.words.incorrect) &&
    Array.isArray(data.sentence_broken) &&
    data.words.word.length === data.words.incorrect.length
  );
}