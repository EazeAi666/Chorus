import { useState } from 'react';
import { Disc3 } from 'lucide-react';

interface ArtworkCoverProps {
  src?: string;
  alt: string;
  variant?: 'obsidian' | 'cobalt' | 'violet' | 'cyan' | 'slate' | 'amber';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const VARIANT_STYLES: Record<
  NonNullable<ArtworkCoverProps['variant']>,
  { bg: string; ring: string; stroke: string }
> = {
  obsidian: {
    bg: 'from-[#181A2C] via-[#29204D] to-[#10111D]',
    ring: 'rgba(150, 104, 255, 0.35)',
    stroke: '#9668FF',
  },
  cobalt: {
    bg: 'from-[#141A33] via-[#222B59] to-[#10111D]',
    ring: 'rgba(54, 201, 232, 0.35)',
    stroke: '#36C9E8',
  },
  violet: {
    bg: 'from-[#29204D] via-[#3A276B] to-[#141326]',
    ring: 'rgba(150, 104, 255, 0.45)',
    stroke: '#C0A6FF',
  },
  cyan: {
    bg: 'from-[#112333] via-[#1C384D] to-[#10111D]',
    ring: 'rgba(54, 201, 232, 0.45)',
    stroke: '#36C9E8',
  },
  slate: {
    bg: 'from-[#1A1C2E] via-[#252842] to-[#10111D]',
    ring: 'rgba(165, 168, 184, 0.25)',
    stroke: '#A5A8B8',
  },
  amber: {
    bg: 'from-[#241B38] via-[#29204D] to-[#121322]',
    ring: 'rgba(150, 104, 255, 0.35)',
    stroke: '#36C9E8',
  },
};

export function ArtworkCover({
  src,
  alt,
  variant = 'violet',
  className = '',
  size = 'md',
}: ArtworkCoverProps) {
  const [imgError, setImgError] = useState(false);
  const style = VARIANT_STYLES[variant];

  if (src && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#171828] ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${style.bg} ${className}`}
      aria-label={alt}
    >
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full opacity-90"
        aria-hidden="true"
      >
        <circle
          cx="60"
          cy="60"
          r="42"
          fill="none"
          stroke={style.ring}
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="60"
          r="28"
          fill="none"
          stroke={style.ring}
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <line
          x1="18"
          y1="60"
          x2="102"
          y2="60"
          stroke={style.stroke}
          strokeOpacity="0.25"
          strokeWidth="1"
        />
      </svg>
      <Disc3
        className={`absolute text-white/75 ${
          size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-8 w-8' : 'h-6 w-6'
        }`}
        strokeWidth={1.5}
      />
    </div>
  );
}
