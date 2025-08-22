// src/types.ts
export type SectionType = 'home' | 'about' | 'projects' | 'contact';

export interface HeaderProps {
  activeSection: SectionType;
  setActiveSection: (section: SectionType) => void;
}

export interface SectionProps {
  setActiveSection: (section: SectionType) => void;
}