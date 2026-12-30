import type { CSSProperties, Ref } from 'react';
import type { CvData } from './types';

interface CvPreviewProps {
  cvData: CvData;
  paperRef: Ref<HTMLDivElement>;
  style: CSSProperties;
  className: string;
}

export function CvPreview({ cvData, paperRef, style, className }: CvPreviewProps) {
  return (
    <div ref={paperRef} style={style} className={className}>
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-black uppercase">{cvData.fullName}</h1>
        <p className="text-xs font-bold text-zinc-800 mt-0.5">{cvData.executiveTitle}</p>
        <div className="flex flex-wrap gap-2 text-[10px] text-zinc-700 mt-2 font-mono">
          <span>{cvData.email}</span>
          <span>• {cvData.phone}</span>
          <span>• {cvData.location}</span>
        </div>
      </div>

      {cvData.biography && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-zinc-300 pb-1 mb-2">
            Executive Biography & Strategic Vision
          </h2>
          <p className="text-[11px] text-zinc-900 leading-relaxed">{cvData.biography}</p>
        </div>
      )}

      {cvData.researchFocus && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-zinc-300 pb-1 mb-1">
            Domain & Strategic Focus Areas
          </h2>
          <p className="text-[11px] text-black font-bold">{cvData.researchFocus}</p>
        </div>
      )}

      {cvData.experiences && cvData.experiences.length > 0 && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-zinc-300 pb-1 mb-2">
            Leadership & Professional Appointments
          </h2>
          <div className="space-y-3">
            {cvData.experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between font-extrabold text-black text-[11px]">
                  <span>{exp.role} — {exp.organization}</span>
                  <span className="text-[10px] font-normal text-zinc-600">{exp.dates}</span>
                </div>
                <ul className="list-disc list-inside mt-1 text-[10px] text-zinc-900 space-y-0.5">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {cvData.publications && cvData.publications.length > 0 && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-zinc-300 pb-1 mb-2">
            Select Publications & Keynotes
          </h2>
          <ul className="space-y-1 text-[10px] text-zinc-900">
            {cvData.publications.map((pub) => (
              <li key={pub.id}>
                • <strong>&quot;{pub.title}&quot;</strong> — <em>{pub.publisher}</em> ({pub.year})
              </li>
            ))}
          </ul>
        </div>
      )}

      {cvData.education && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-zinc-300 pb-1 mb-1">
            Academic Degrees & Credentials
          </h2>
          <p className="text-[11px] text-zinc-900">{cvData.education}</p>
        </div>
      )}
    </div>
  );
}
