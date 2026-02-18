
import React from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;
}

export const Heading: React.FC<Props> = ({ children, className = '' }) => (
  <h1 className={`bebas text-5xl md:text-6xl font-bold tracking-tight text-[#800000] uppercase mb-4 ${className}`}>
    {children}
  </h1>
);

export const Subheading: React.FC<Props> = ({ children, className = '' }) => (
  <h2 className={`bebas text-2xl font-bold text-[#800000] uppercase mb-3 ${className}`}>
    {children}
  </h2>
);

export const Body: React.FC<Props> = ({ children, className = '' }) => (
  <p className={`text-gray-600 leading-relaxed mb-4 text-base md:text-lg ${className}`}>
    {children}
  </p>
);

export const GoldDivider: React.FC = () => (
  <div className="h-[1px] w-full bg-gray-100 my-8" />
);
