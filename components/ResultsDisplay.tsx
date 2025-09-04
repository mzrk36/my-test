
import React from 'react';
import type { GeneratedContent } from '../types';
import { Card } from './common/Card';
import { CopyButton } from './common/CopyButton';
import { TitleIcon, DescriptionIcon, TagsIcon } from './common/Icons';

interface ResultsDisplayProps {
  content: GeneratedContent | null;
  isLoading: boolean;
}

const SkeletonLoader: React.FC<{className?: string}> = ({className}) => (
    <div className={`bg-slate-700/50 rounded-md animate-pulse ${className}`} />
);

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ content, isLoading }) => {
  if (isLoading) {
    return (
      <div className="space-y-6">
        <Card>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold flex items-center gap-2"><TitleIcon className="w-6 h-6"/> Titles</h3>
          </div>
          <div className="space-y-3">
              <SkeletonLoader className="h-6 w-full"/>
              <SkeletonLoader className="h-6 w-11/12"/>
              <SkeletonLoader className="h-6 w-10/12"/>
          </div>
        </Card>
        <Card>
           <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold flex items-center gap-2"><DescriptionIcon className="w-6 h-6"/> Description</h3>
          </div>
          <div className="space-y-3">
              <SkeletonLoader className="h-4 w-full"/>
              <SkeletonLoader className="h-4 w-full"/>
              <SkeletonLoader className="h-4 w-11/12"/>
              <SkeletonLoader className="h-4 w-full mt-4"/>
              <SkeletonLoader className="h-4 w-10/12"/>
          </div>
        </Card>
        <Card>
           <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold flex items-center gap-2"><TagsIcon className="w-6 h-6"/> Tags</h3>
          </div>
          <div className="flex flex-wrap gap-2">
              <SkeletonLoader className="h-8 w-24"/>
              <SkeletonLoader className="h-8 w-32"/>
              <SkeletonLoader className="h-8 w-20"/>
              <SkeletonLoader className="h-8 w-28"/>
              <SkeletonLoader className="h-8 w-24"/>
          </div>
        </Card>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="text-center py-16 px-6 bg-slate-800/50 rounded-xl border border-dashed border-slate-700">
        <h2 className="text-xl font-medium text-slate-400">Your generated content will appear here.</h2>
        <p className="text-slate-500 mt-2">Enter a topic above and click "Generate" to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold flex items-center gap-2"><TitleIcon className="w-6 h-6 text-purple-400"/> Video Titles</h3>
          <CopyButton textToCopy={content.titles.join('\n')} />
        </div>
        <ul className="list-disc list-inside space-y-2 text-slate-300">
          {content.titles.map((title, index) => (
            <li key={index}>{title}</li>
          ))}
        </ul>
      </Card>

      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold flex items-center gap-2"><DescriptionIcon className="w-6 h-6 text-indigo-400"/> Video Description</h3>
          <CopyButton textToCopy={content.description} />
        </div>
        <p className="whitespace-pre-wrap text-slate-300 leading-relaxed">{content.description}</p>
      </Card>

      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold flex items-center gap-2"><TagsIcon className="w-6 h-6 text-pink-400"/> YouTube Tags</h3>
          <CopyButton textToCopy={content.tags.join(', ')} />
        </div>
        <div className="flex flex-wrap gap-2">
          {content.tags.map((tag, index) => (
            <span key={index} className="bg-slate-700 text-slate-300 text-sm font-medium px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
};
