
import React, { useState } from 'react';
import type { ActivityData } from '../types';
import SentenceRenderer from './SentenceRenderer';

interface ActivityScreenProps {
  data: ActivityData;
  onBack: () => void;
}

const ActivityScreen: React.FC<ActivityScreenProps> = ({ data, onBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSentenceComplete, setIsSentenceComplete] = useState(false);
  const [isActivityFinished, setIsActivityFinished] = useState(false);

  const totalSentences = data.sentences.length;
  const currentSentence = data.sentences[currentIndex];

  const handleNext = () => {
    if (currentIndex < totalSentences - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsSentenceComplete(false);
    } else {
      setIsActivityFinished(true);
    }
  };
  
  const handleTryAgain = () => {
      onBack();
  }

  const handleSentenceComplete = () => {
    setIsSentenceComplete(true);
  };

  if (isActivityFinished) {
    return (
      <div className="text-center bg-gray-800 rounded-2xl shadow-2xl p-12 flex flex-col items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-green-400 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="text-4xl font-bold text-white mb-4">Congratulations!</h2>
        <p className="text-gray-300 text-lg mb-8">You have completed the activity.</p>
        <button onClick={handleTryAgain} className="bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 transition-all duration-300 transform hover:scale-105">
          Visualize Another JSON
        </button>
      </div>
    )
  }

  return (
    <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 w-full">
      <div className="flex justify-between items-center mb-6">
        <button onClick={onBack} className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <div className="text-lg font-semibold text-gray-300">
          Sentence <span className="text-cyan-400">{currentIndex + 1}</span> / {totalSentences}
        </div>
      </div>
      
      <div className="w-full bg-gray-700 rounded-full h-2.5 mb-8">
        <div className="bg-cyan-500 h-2.5 rounded-full" style={{ width: `${((currentIndex + 1) / totalSentences) * 100}%` }}></div>
      </div>

      <div className="min-h-[200px] flex items-center justify-center p-4 bg-gray-900 rounded-lg mb-8">
        <SentenceRenderer key={currentSentence.id} data={currentSentence} onComplete={handleSentenceComplete} />
      </div>

      <div className="text-center">
        <button 
          onClick={handleNext} 
          disabled={!isSentenceComplete}
          className="bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:scale-100"
        >
          {currentIndex < totalSentences - 1 ? 'Next Sentence' : 'Finish'}
        </button>
      </div>
    </div>
  );
};

export default ActivityScreen;
