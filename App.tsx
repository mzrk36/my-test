
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { TopicInputForm } from './components/TopicInputForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import { HistoryPanel } from './components/HistoryPanel';
import { generateYouTubeContent } from './services/geminiService';
import type { GeneratedContent, HistoryItem } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';

const App: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('mojaLoveableHistory', []);

  const handleGenerate = useCallback(async (currentTopic: string) => {
    if (!currentTopic.trim()) {
      setError('Please enter a video topic.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);

    try {
      const content = await generateYouTubeContent(currentTopic);
      setGeneratedContent(content);
      // Add to history
      const newHistoryItem: HistoryItem = {
        id: new Date().toISOString(),
        topic: currentTopic,
        content: content,
      };
      setHistory(prevHistory => [newHistoryItem, ...prevHistory.slice(0, 19)]); // Keep history to 20 items
    } catch (e) {
      console.error(e);
      setError('Failed to generate content. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [setHistory]);
  
  const handleHistorySelect = (item: HistoryItem) => {
    setTopic(item.topic);
    setGeneratedContent(item.content);
    setError(null);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row gap-8">
        <div className="lg:w-2/3 flex flex-col gap-6">
          <TopicInputForm
            topic={topic}
            setTopic={setTopic}
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />
          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}
          <ResultsDisplay content={generatedContent} isLoading={isLoading} />
        </div>
        <div className="lg:w-1/3">
          <HistoryPanel 
            history={history} 
            onSelect={handleHistorySelect}
            onClear={handleClearHistory}
          />
        </div>
      </main>
      <footer className="text-center py-4 text-slate-500 text-sm">
        <p>Powered by AI. Built for Creators.</p>
      </footer>
    </div>
  );
};

export default App;
