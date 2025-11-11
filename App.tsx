import React, { useState, useCallback } from 'react';
import { JsonType, type ActivityData, type JsonData1, type JsonData2, isJsonData1, isJsonData2 } from './types';
import JsonInputScreen from './components/JsonInputScreen';
import ActivityScreen from './components/ActivityScreen';

function App() {
  const [view, setView] = useState<'input' | 'activity'>('input');
  const [activityData, setActivityData] = useState<ActivityData | null>(null);
  const [isPlayMode, setIsPlayMode] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartActivity = useCallback((jsonString: string, type: JsonType, playMode: boolean) => {
    setError(null);
    if (!jsonString.trim()) {
      setError("JSON input cannot be empty.");
      return;
    }

    try {
      const parsedJson = JSON.parse(jsonString);
      let data: ActivityData | null = null;

      if (type === JsonType.Type1 && isJsonData1(parsedJson)) {
        data = processType1(parsedJson);
      } else if (type === JsonType.Type2 && isJsonData2(parsedJson)) {
        data = processType2(parsedJson);
      } else {
        throw new Error(`The provided JSON does not match the expected structure for ${type}.`);
      }

      setActivityData(data);
      setIsPlayMode(playMode);
      setView('activity');

    } catch (e: any) {
      if (e instanceof SyntaxError) {
        setError("Invalid JSON format. Please check for syntax errors.");
      } else {
        setError(e.message || "An unknown error occurred while processing the JSON.");
      }
    }
  }, []);

  const processType1 = (data: JsonData1): ActivityData => {
    const incorrectToCorrectMap = data.incorrect.reduce((acc, incorrectWord, i) => {
      acc[incorrectWord] = data.word[i];
      return acc;
    }, {} as Record<string, string>);
    
    return processSentences(data.sentence_broken, data.sentence_original, incorrectToCorrectMap);
  };

  const processType2 = (data: JsonData2): ActivityData => {
    const incorrectToCorrectMap = data.words.incorrect.reduce((acc, incorrectWord, i) => {
      acc[incorrectWord] = data.words.word[i];
      return acc;
    }, {} as Record<string, string>);

    return processSentences(data.sentence_broken, data.sentence_original, incorrectToCorrectMap);
  };

  const processSentences = (brokenSentences: string[], originalSentences: string[], incorrectToCorrectMap: Record<string, string>): ActivityData => {
    const sentences = brokenSentences.map((html, index) => {
      const incorrectWordsInSentence = (html.match(/<span>(.*?)<\/span>/g) || [])
        .map(span => span.replace(/<\/?span>/g, ''));
      
      return {
        id: index,
        brokenHtml: html,
        originalSentence: originalSentences[index],
        incorrectToCorrectMap: incorrectToCorrectMap,
        allIncorrectWordsInSentence: incorrectWordsInSentence,
      };
    });

    return { sentences };
  };

  const handleGoBack = () => {
    setView('input');
    setActivityData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl mx-auto">
        {view === 'input' && (
          <JsonInputScreen onStart={handleStartActivity} error={error} />
        )}
        {view === 'activity' && activityData && (
          <ActivityScreen data={activityData} onBack={handleGoBack} isPlayMode={isPlayMode} />
        )}
      </div>
    </div>
  );
}

export default App;