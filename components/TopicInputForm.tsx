
import React from 'react';
import { Button } from './common/Button';
import { MagicWandIcon } from './common/Icons';

interface TopicInputFormProps {
  topic: string;
  setTopic: (topic: string) => void;
  onGenerate: (topic: string) => void;
  isLoading: boolean;
}

export const TopicInputForm: React.FC<TopicInputFormProps> = ({ topic, setTopic, onGenerate, isLoading }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(topic);
  };

  return (
    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50 shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="video-topic" className="block text-sm font-medium text-slate-300 mb-2">
            Enter Your Video Topic
          </label>
          <textarea
            id="video-topic"
            rows={3}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., '10-minute morning yoga routine for beginners'"
            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors placeholder-slate-500"
            disabled={isLoading}
          />
        </div>
        <div className="flex justify-end">
          <Button type="submit" isLoading={isLoading} disabled={isLoading || !topic.trim()}>
            <MagicWandIcon className="w-5 h-5 mr-2" />
            {isLoading ? 'Generating...' : 'Generate Content'}
          </Button>
        </div>
      </form>
    </div>
  );
};
