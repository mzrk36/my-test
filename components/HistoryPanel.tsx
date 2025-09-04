
import React from 'react';
import type { HistoryItem } from '../types';
import { TrashIcon } from './common/Icons';

interface HistoryPanelProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect, onClear }) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50 shadow-lg h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Generation History</h3>
        {history.length > 0 && (
            <button onClick={onClear} className="text-slate-400 hover:text-red-400 transition-colors flex items-center text-sm" aria-label="Clear history">
                <TrashIcon className="w-4 h-4 mr-1" />
                Clear
            </button>
        )}
      </div>
      {history.length === 0 ? (
        <div className="flex-grow flex items-center justify-center text-center text-slate-500">
          <p>Your past generations will be saved here.</p>
        </div>
      ) : (
        <ul className="space-y-2 overflow-y-auto max-h-[60vh] pr-2 -mr-2">
          {history.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onSelect(item)}
                className="w-full text-left p-3 bg-slate-900/50 hover:bg-slate-700/50 rounded-lg border border-slate-700/50 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <p className="font-medium text-slate-300 truncate">{item.topic}</p>
                <p className="text-xs text-slate-500">{new Date(item.id).toLocaleString()}</p>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
