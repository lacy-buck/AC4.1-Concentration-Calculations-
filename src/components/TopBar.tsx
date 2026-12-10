import React from 'react';
import { TopicId } from '../types/chemistry';

interface TopBarProps {
  mode: 'practice' | 'engagement' | 'quiz';
  activeTopic: TopicId;
  onSelectTopic: (topic: TopicId) => void;
  onSelectEngagement: () => void;
  onToggleQuiz: () => void;
}

const TOPIC_LINKS: { id: TopicId; label: string }[] = [
  { id: 'molarity', label: 'Molarity' },
  { id: 'titration', label: 'Titration' },
  { id: 'ppm', label: 'ppm' },
  { id: 'precipitation', label: 'Cation Removal' },
  { id: 'all', label: 'All Topics' },
];

export const TopBar: React.FC<TopBarProps> = ({
  mode,
  activeTopic,
  onSelectTopic,
  onSelectEngagement,
  onToggleQuiz,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTopic('all')}
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded-sm"
        >
          MolMetric
        </button>

        {/* Zone 2: Concise single-line navigation tabs */}
        <nav
          aria-label="Chemistry navigation"
          className="hidden md:flex items-center gap-6"
        >
          {TOPIC_LINKS.map((item) => {
            const isActive = mode === 'practice' && activeTopic === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTopic(item.id)}
                className={`py-1 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isActive
                    ? 'border-sky-600 text-slate-900'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onSelectEngagement}
            className={`py-1 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              mode === 'engagement'
                ? 'border-sky-600 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Engagement
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleQuiz}
            className={`px-4 py-2 text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-600 ${
              mode !== 'quiz'
                ? 'bg-sky-600 text-white hover:bg-sky-700'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {mode !== 'quiz' ? 'Start Quiz' : 'Back to Practice'}
          </button>
        </div>
      </div>

      {/* Mobile navigation row */}
      {mode !== 'quiz' && (
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-4 overflow-x-auto">
          {TOPIC_LINKS.map((item) => {
            const isActive = mode === 'practice' && activeTopic === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTopic(item.id)}
                className={`py-1 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                  isActive
                    ? 'border-sky-600 text-slate-900'
                    : 'border-transparent text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onSelectEngagement}
            className={`py-1 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              mode === 'engagement'
                ? 'border-sky-600 text-slate-900'
                : 'border-transparent text-slate-600'
            }`}
          >
            Engagement
          </button>
        </div>
      )}
    </header>
  );
};
