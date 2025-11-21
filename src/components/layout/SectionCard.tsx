import React from 'react';

// Simple utility to join classes
function classNames(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}

interface SectionCardProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const SectionCard = ({ children, className = "", id }: SectionCardProps) => {
  // If the user didn't provide a background class, default to bg-white
  const hasBg = className.includes('bg-');
  const baseClasses = `rounded-[2.5rem] shadow-sm p-8 md:p-16 mx-auto max-w-[98%] md:max-w-[96%] overflow-hidden ${!hasBg ? 'bg-white' : ''}`;

  return (
    <section id={id} className="py-4 md:py-6 px-2 md:px-4">
      <div className={classNames(baseClasses, className)}>
        {children}
      </div>
    </section>
  );
};