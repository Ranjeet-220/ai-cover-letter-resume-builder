import { useState } from 'react';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import type { CoverLetterRecord, ResumeProfile } from '@/lib/storage';
import { CoverLetterEditor } from './CoverLetterEditor';
import { MVPGenerator } from './MVPGenerator';

export function CoverLetterTool({ activeProfile }: { activeProfile: ResumeProfile | null }) {
  const [activeLetter, setActiveLetter] = useState<CoverLetterRecord | null>(null);

  const handleCreateNewLetter = () => {
    const newLetter: CoverLetterRecord = {
      id: '',
      title: 'New Application',
      company: '',
      jobTitle: '',
      jobDescription: '',
      content: '',
      status: 'Draft',
      matchScore: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      resumeProfileId: activeProfile?.id,
    };
    setActiveLetter(newLetter);
  };

  return (
    <ErrorBoundary fallbackTitle="Cover Letter Error">
      <div className="flex-1 flex flex-col">
        {activeLetter ? (
          <>
            {/* Active Editor Top Status Banner */}
            <div className="max-w-7xl mx-auto px-4 pt-4 w-full">
              <div className="p-3 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-zinc-200 font-semibold">Full Editor Mode</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-400 truncate max-w-xs">{activeLetter.title || 'Untitled Draft'}</span>
                </div>
                <button
                  onClick={() => setActiveLetter(null)}
                  className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700/80 text-xs font-medium transition cursor-pointer flex items-center gap-1.5"
                >
                  <span>← Switch to Quick Generator</span>
                </button>
              </div>
            </div>

            <CoverLetterEditor
              initialLetter={activeLetter}
              activeProfile={activeProfile}
              onSave={setActiveLetter}
            />
          </>
        ) : (
          <MVPGenerator />
        )}

        {/* Mode Switching Helper Banner */}
        <div className="max-w-7xl mx-auto px-4 pb-8 w-full">
          <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            {activeLetter ? (
              <>
                <span className="text-zinc-400">Done editing this draft or want to generate a new one quickly?</span>
                <button
                  onClick={() => setActiveLetter(null)}
                  className="px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-700 font-semibold transition cursor-pointer flex items-center gap-1.5"
                >
                  ← Switch to Quick Generator
                </button>
              </>
            ) : (
              <>
                <span className="text-zinc-400">Need full control over layout, line-by-line editing, and live preview?</span>
                <button
                  onClick={handleCreateNewLetter}
                  className="px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-700 font-semibold transition cursor-pointer flex items-center gap-1.5"
                >
                  Open Full Editor →
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}
