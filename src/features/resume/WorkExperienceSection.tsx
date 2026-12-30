import { Briefcase, Plus, Trash2, Zap } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import type { WorkExperienceItem } from './types';

interface WorkExperienceSectionProps {
  experiences: WorkExperienceItem[];
  updateExperiences: (update: (items: WorkExperienceItem[]) => WorkExperienceItem[]) => void;
  onEnhanceBullet: (experienceId: string, bulletIndex: number) => void;
  enhancingBulletId: string | null;
}

export function WorkExperienceSection({
  experiences,
  updateExperiences,
  onEnhanceBullet,
  enhancingBulletId,
}: WorkExperienceSectionProps) {
  const { showToast } = useToast();

  const updateExperience = (id: string, update: (item: WorkExperienceItem) => WorkExperienceItem) => {
    updateExperiences((items) => items.map((item) => item.id === id ? update(item) : item));
  };

  const updateField = (id: string, fields: Partial<WorkExperienceItem>) => {
    updateExperience(id, (item) => ({ ...item, ...fields }));
  };

  const handleAddExperience = () => {
    const experience: WorkExperienceItem = {
      id: `exp-${Date.now()}`,
      company: 'New Company',
      role: 'Role Title',
      location: 'City, State',
      startDate: '2023',
      endDate: 'Present',
      bullets: ['Led cross-functional initiatives driving key operational outcomes.'],
    };
    updateExperiences((items) => [...items, experience]);
  };

  const handleRemoveExperience = (id: string) => {
    updateExperiences((items) => items.filter((item) => item.id !== id));
  };

  const handleAddBullet = (id: string) => {
    updateExperience(id, (item) => ({ ...item, bullets: [...item.bullets, 'New impact bullet point...'] }));
  };

  const handleRemoveBullet = (id: string, bulletIndex: number) => {
    updateExperience(id, (item) => ({
      ...item,
      bullets: item.bullets.filter((_, index) => index !== bulletIndex),
    }));
    showToast('Bullet Removed', 'Removed bullet point from experience.');
  };

  return (
    <div className="bg-zinc-950/70 border border-zinc-800/80 rounded-2xl p-5 shadow-lg space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-zinc-900 flex items-center justify-center text-zinc-300 border border-zinc-800">
            <Briefcase className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-white">Work Experience</h3>
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">
                {experiences.length}
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={handleAddExperience}
          className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold border border-zinc-700 transition flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Position</span>
        </button>
      </div>

      {/* Experience Items */}
      <div className="space-y-4">
        {experiences.map((exp, expIdx) => (
          <div
            key={exp.id}
            className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-3.5 transition hover:border-zinc-700/80"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-300">
                #{expIdx + 1} {exp.role || 'Position'} {exp.company ? `at ${exp.company}` : ''}
              </span>
              <button
                type="button"
                onClick={() => handleRemoveExperience(exp.id)}
                className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                title="Remove this position"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="text-[11px]">Remove</span>
              </button>
            </div>

            {/* Company & Role */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-zinc-300 mb-1">Company / Organization *</label>
                <input
                  type="text"
                  placeholder="e.g. Stripe Tech Solutions"
                  value={exp.company}
                  onChange={(e) => updateField(exp.id, { company: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-white text-xs placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-zinc-300 mb-1">Job Title / Role *</label>
                <input
                  type="text"
                  placeholder="e.g. Senior Full-Stack Engineer"
                  value={exp.role}
                  onChange={(e) => updateField(exp.id, { role: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-white text-xs placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
                />
              </div>
            </div>

            {/* Location & Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-zinc-300 mb-1">Location</label>
                <input
                  type="text"
                  placeholder="San Francisco, CA"
                  value={exp.location || ''}
                  onChange={(e) => updateField(exp.id, { location: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-white text-xs placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-zinc-300 mb-1">Start Date</label>
                <input
                  type="text"
                  placeholder="Jan 2022"
                  value={exp.startDate || ''}
                  onChange={(e) => updateField(exp.id, { startDate: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-white text-xs placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-zinc-300 mb-1">End Date</label>
                <input
                  type="text"
                  placeholder="Present"
                  value={exp.endDate || ''}
                  onChange={(e) => updateField(exp.id, { endDate: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-white text-xs placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
                />
              </div>
            </div>

            {/* Bullet Points */}
            <div className="space-y-2 pt-1 border-t border-zinc-800/60">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-medium text-zinc-400">Bullet Points & Impact</label>
                <button
                  type="button"
                  onClick={() => handleAddBullet(exp.id)}
                  className="text-xs text-zinc-300 hover:text-white flex items-center gap-1 transition cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Add bullet
                </button>
              </div>

              {exp.bullets.map((b, bulletIdx) => (
                <div key={bulletIdx} className="flex flex-col sm:flex-row gap-2 sm:items-start">
                  <textarea
                    rows={2}
                    value={b}
                    onChange={(e) => {
                      const value = e.target.value;
                      updateExperience(exp.id, (item) => ({
                        ...item,
                        bullets: item.bullets.map((text, index) => index === bulletIdx ? value : text),
                      }));
                    }}
                    className="w-full sm:flex-1 p-2 rounded-lg bg-zinc-950/80 border border-zinc-800 text-zinc-200 text-xs leading-relaxed resize-y focus:outline-none focus:border-zinc-500"
                  />
                  <div className="flex items-center gap-1.5 self-end sm:self-start">
                    <button
                      type="button"
                      onClick={() => onEnhanceBullet(exp.id, bulletIdx)}
                      disabled={enhancingBulletId === `${exp.id}-${bulletIdx}`}
                      className="px-2.5 py-1.5 rounded-lg gradient-btn text-[11px] font-semibold transition flex items-center gap-1 cursor-pointer disabled:opacity-50 shadow-sm"
                      title="Enhance with Google XYZ formula (Accomplished [X] by [Y] resulting in [Z])"
                    >
                      <Zap className="w-3 h-3 text-white" />
                      <span>{enhancingBulletId === `${exp.id}-${bulletIdx}` ? 'Enhancing...' : 'AI Metric'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveBullet(exp.id, bulletIdx)}
                      className="p-1.5 rounded-lg bg-zinc-950/80 hover:bg-zinc-800 text-zinc-400 hover:text-rose-400 border border-zinc-800 transition cursor-pointer"
                      title="Delete bullet point"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
