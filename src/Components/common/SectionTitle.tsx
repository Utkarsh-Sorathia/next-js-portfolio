import { ReactNode } from 'react';
import HeadingDecor from '@/Components/seasonal/christmas/HeadingDecor';

const SectionTitle = ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    // Phones: long headings wrap, so lines need 36px. The margins give back the extra 12px,
    // which keeps one-line headings exactly where they were with the old 24px lines.
    <h2 className="text-center mx-auto text-3xl/9 -mt-1.5 mb-6.5 md:text-4xl/6 md:mt-0 md:mb-10 font-bold">
      <span className="xmas-heading">
        {children}
        <HeadingDecor />
      </span>
    </h2>
  );
};

export default SectionTitle;
