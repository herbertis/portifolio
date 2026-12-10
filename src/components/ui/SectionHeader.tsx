import React from 'react';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'split';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  description,
  align = 'split',
}) => {
  return (
    <div className="mb-14 md:mb-20">
      <div className="mb-6 flex items-center gap-4">
        <span className="type-mono-label text-[#C6FF00]">{index}</span>
        <span className="h-[1px] w-10 bg-[rgba(198,255,0,0.45)]" aria-hidden="true" />
        <span className="type-mono-label text-[#9CA29B]">{eyebrow}</span>
      </div>

      {align === 'split' && description ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="type-section text-[#F2F4F0] lg:col-span-7">{title}</h2>
          <p className="max-w-md text-sm leading-relaxed text-[#9CA29B] sm:text-base lg:col-span-5 lg:justify-self-end">
            {description}
          </p>
        </div>
      ) : (
        <div className="max-w-4xl">
          <h2 className="type-section text-[#F2F4F0]">{title}</h2>
          {description && (
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#9CA29B] sm:text-base">
              {description}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
