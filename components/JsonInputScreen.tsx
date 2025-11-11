import React, { useState } from 'react';
import { JsonType } from '../types';

interface JsonInputScreenProps {
  onStart: (jsonString: string, type: JsonType, isPlayMode: boolean) => void;
  error: string | null;
}

const JsonInputScreen: React.FC<JsonInputScreenProps> = ({ onStart, error }) => {
  const [jsonString, setJsonString] = useState('');
  const [jsonType, setJsonType] = useState<JsonType>(JsonType.Type1);
  const [isPlayMode, setIsPlayMode] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart(jsonString, jsonType, isPlayMode);
  };

  return (
    <div className="bg-gray-800 rounded-2xl shadow-2xl p-8">
      <h1 className="text-4xl font-bold text-center mb-2 text-cyan-400">Spot the Word</h1>
      <p className="text-center text-gray-400 mb-8">Activity Visualizer</p>

      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-300 mb-3">1. Select JSON Type</label>
          <div className="relative flex w-full p-1 bg-gray-900 rounded-full">
            <span
              className="absolute top-0 left-0 h-full w-1/2 bg-cyan-500 rounded-full transition-transform duration-300 ease-in-out"
              style={{ transform: jsonType === JsonType.Type1 ? 'translateX(0)' : 'translateX(100%)' }}
            ></span>
            <button
              type="button"
              onClick={() => setJsonType(JsonType.Type1)}
              className={`relative z-10 w-1/2 py-2 text-center rounded-full transition-colors duration-300 ${jsonType === JsonType.Type1 ? 'text-white' : 'text-gray-400'}`}
            >
              Type 1
            </button>
            <button
              type="button"
              onClick={() => setJsonType(JsonType.Type2)}
              className={`relative z-10 w-1/2 py-2 text-center rounded-full transition-colors duration-300 ${jsonType === JsonType.Type2 ? 'text-white' : 'text-gray-400'}`}
            >
              Type 2
            </button>
          </div>
        </div>

        <div className="mb-6">
          <label htmlFor="json-input" className="block text-lg font-medium text-gray-300 mb-3">2. Paste your JSON</label>
          <textarea
            id="json-input"
            value={jsonString}
            onChange={(e) => setJsonString(e.target.value)}
            className={`w-full h-64 p-4 bg-gray-900 text-gray-200 border-2 rounded-lg focus:outline-none focus:ring-2 transition-colors duration-300 font-mono ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-700 focus:ring-cyan-500'}`}
            placeholder={`{
  "sentence_original": [...],
  ...
}`}
          />
        </div>
        
        <div className="flex items-center justify-center mb-6">
          <input
            id="play-mode-checkbox"
            type="checkbox"
            checked={isPlayMode}
            onChange={(e) => setIsPlayMode(e.target.checked)}
            className="w-4 h-4 text-cyan-600 bg-gray-700 border-gray-600 rounded focus:ring-cyan-500 focus:ring-offset-gray-800"
          />
          <label htmlFor="play-mode-checkbox" className="ml-2 text-sm font-medium text-gray-300 cursor-pointer">
            I actually want to play
          </label>
        </div>


        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg mb-6 text-center">
            <p>{error}</p>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 transition-all duration-300 transform hover:scale-105"
        >
          Visualize Activity
        </button>
      </form>
    </div>
  );
};

export default JsonInputScreen;