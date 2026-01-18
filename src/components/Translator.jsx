import React, { useState } from 'react';
import { translateText } from '../services/api';

const Translator = () => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [targetLang, setTargetLang] = useState('ta');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showCopied, setShowCopied] = useState(false);

  const languages = [
    { code: 'ta', name: 'Tamil' },
    { code: 'te', name: 'Telugu' },
    { code: 'hi', name: 'Hindi' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ru', name: 'Russian' },
  ];

  const handleTranslate = async () => {
    if (!inputText) return;
    
    setIsLoading(true);
    setError('');
    setTranslatedText('');
    setShowCopied(false);

    try {
      const result = await translateText(inputText, targetLang);
      setTranslatedText(result);
    } catch (err) {
      setError('Failed to translate. Please check your API key or connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (translatedText) {
      navigator.clipboard.writeText(translatedText);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    }
  };

  return (
    // --- MAIN CONTAINER ---
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-gray-100">
      
      {/* --- WATERMARK BACKGROUND LAYER --- */}
      <div 
        className="absolute inset-0 z-0 opacity-10" 
        style={{ 
          backgroundImage: "url('/logo.png')", 
          backgroundRepeat: 'repeat',       
          backgroundSize: '300px 300px',    
          backgroundPosition: 'center'
        }}
      ></div>

      {/* --- WHITE CARD CONTAINER (Solid White, No Transparency) --- */}
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl p-8 border border-gray-200 relative z-10">
        
        <h1 className="text-3xl font-bold text-center mb-2 text-gray-900">
          Global Text Translator
        </h1>
        <p className="text-center text-gray-500 mb-8 text-sm">
          Translate English to your favorite language instantly
        </p>

        {/* Input Area */}
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">English (Source)</label>
          <textarea
            className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-lg text-gray-800 placeholder-gray-400 shadow-inner"
            placeholder="Type something in English..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          ></textarea>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
          <div className="w-full md:w-1/2">
            <label className="block text-gray-700 text-sm font-bold mb-2">Target Language</label>
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-200 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer shadow-sm"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code} className="text-gray-900">
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleTranslate}
            disabled={isLoading || !inputText}
            className={`w-full md:w-auto px-8 py-3 rounded-lg font-bold transition-all duration-200 
              ${isLoading || !inputText 
                ? 'bg-gray-300 cursor-not-allowed text-gray-500' 
                : 'bg-gray-900 hover:bg-gray-800 text-white shadow-lg hover:shadow-xl'}`}
          >
            {isLoading ? 'Translating...' : 'Translate Now'}
          </button>
        </div>

        {/* Output Area */}
        <div className="relative mb-8">
            <div className="flex justify-between items-end mb-2">
                <label className="block text-gray-700 text-sm font-bold">Translation</label>
                
                {translatedText && (
                    <button 
                        onClick={handleCopy}
                        className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-500 transition-colors font-semibold"
                    >
                        {showCopied ? (
                            <span className="text-green-600 font-bold">Copied!</span>
                        ) : (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                Copy Text
                            </>
                        )}
                    </button>
                )}
            </div>

            <div className={`w-full h-32 p-4 rounded-lg bg-white border ${translatedText ? 'border-green-500' : 'border-gray-200'} text-lg shadow-sm`}>
              {error ? (
                <span className="text-red-500">{error}</span>
              ) : (
                <span className={translatedText ? 'text-gray-800' : 'text-gray-400'}>
                  {translatedText || "Translation will appear here..."}
                </span>
              )}
            </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 pt-6 text-center">
            <p className="text-gray-600 text-sm">
                &copy; {new Date().getFullYear()} Pavithra Srinivasan. All Rights Reserved.
            </p>
            <a 
              href="mailto:pavithrasrinivasan520@gmail.com" 
              className="text-gray-500 text-xs mt-2 hover:text-blue-600 transition-colors block font-medium"
            >
              pavithrasrinivasan520@gmail.com
            </a>
        </div>

      </div>
    </div>
  );
};

export default Translator;