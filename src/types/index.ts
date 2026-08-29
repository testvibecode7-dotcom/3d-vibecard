export interface NavItemProps {
  label: string;
  href: string;
  index: string;
  onClick?: () => void;
}

export interface ScrollRevealProps {
  text: string;
  className?: string;
  baseRotation?: number;
  baseOpacity?: number;
  blurStrength?: number;
  stagger?: number;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export interface LoreCardProps {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
}
