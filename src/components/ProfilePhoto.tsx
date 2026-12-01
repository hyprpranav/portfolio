import React, { useState } from 'react';
import { HERO_CUTOUT_IMAGE, encodeAssetPath } from '../utils/assetPaths';

interface ProfilePhotoProps {
  imagePath?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Hero Portrait Frame:
 * Scales up the transparent cutout (hero-cutout.png) to compensate for its top transparent padding,
 * while tightening the angled lime-green frame so the subject fills and pops cleanly above the top edge.
 */
export const ProfilePhoto: React.FC<ProfilePhotoProps> = ({
  imagePath = HERO_CUTOUT_IMAGE,
  compact = false,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const src = encodeAssetPath(imagePath);

  return (
    <div
      className={`relative select-none ${
        compact
          ? 'w-[220px] h-[235px] sm:w-[250px] sm:h-[265px]'
          : 'w-[300px] h-[335px] sm:w-[375px] sm:h-[405px] xl:w-[410px] xl:h-[435px]'
      } ${className}`}
    >
      {/* Back offset dark-forest shadow plate (slightly smaller) */}
      <div
        className={`absolute rounded-[28px] bg-[#0a2614]/65 border border-[#c4f83e]/15 backdrop-blur-sm pointer-events-none ${
          compact ? 'inset-x-6 top-11 bottom-2' : 'inset-x-8 top-14 bottom-3'
        }`}
        style={{ transform: 'rotate(5deg) skewX(-6deg)' }}
      />

      {/* Main angled glowing lime-green frame (slightly tighter around subject) */}
      <div
        className={`absolute rounded-[26px] border-2 border-[#c4f83e]/90 bg-gradient-to-br from-[#0e2d1a]/55 via-[#07190e]/75 to-[#040b06]/85 shadow-[0_0_40px_-8px_rgba(196,248,62,0.45)] overflow-hidden pointer-events-none ${
          compact ? 'inset-x-5 top-10 bottom-2.5' : 'inset-x-7 top-12 bottom-3.5'
        }`}
        style={{ transform: 'rotate(-2deg) skewX(-6deg)' }}
      >
        <div
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl opacity-30"
          style={{ background: 'radial-gradient(circle, #c4f83e 0%, transparent 70%)' }}
        />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 35%, rgba(196,248,62,0.22), transparent 60%)',
          }}
        />
      </div>

      {/* Glowing orbital lime nodes aligned to the tighter frame */}
      <span
        className={`absolute rounded-full bg-[#c4f83e] shadow-[0_0_12px_#c4f83e] z-30 pointer-events-none ${
          compact ? 'top-9 right-8 w-2 h-2' : 'top-11 right-11 w-2.5 h-2.5'
        }`}
      />
      <span
        className={`absolute top-[54%] rounded-full bg-[#c4f83e] shadow-[0_0_10px_#c4f83e] z-30 pointer-events-none ${
          compact ? 'left-2 w-1.5 h-1.5' : 'left-3 w-2 h-2'
        }`}
      />

      {/* Enlarged transparent cutout portrait: head rises cleanly above top edge, bottom clips on frame */}
      <div
        className="absolute inset-0 z-20 flex items-end justify-center overflow-hidden"
        style={{
          clipPath: compact
            ? 'polygon(-10% -25%, 112% -25%, 94% 94.5%, 6% 94.5%)'
            : 'polygon(-10% -25%, 112% -25%, 95% 94%, 5% 94%)',
        }}
      >
        {!hasError ? (
          <img
            src={src}
            alt="Harish Pranav S — ECE Engineer"
            onError={() => setHasError(true)}
            className="w-[132%] max-w-none h-[124%] object-contain object-bottom translate-y-[2%] drop-shadow-[0_14px_28px_rgba(0,0,0,0.78)]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-display text-5xl font-bold text-[#c4f83e]">
            HP
          </div>
        )}
      </div>

      {/* Botanical leaf accent resting on bottom-right corner of the tighter frame */}
      <svg
        viewBox="0 0 120 90"
        className={`absolute z-30 pointer-events-none drop-shadow-[0_8px_14px_rgba(0,0,0,0.65)] animate-leaf-float ${
          compact ? 'bottom-0 right-2 w-14 h-11' : 'bottom-0 right-4 w-20 h-16'
        }`}
      >
        <defs>
          <linearGradient id="heroLeafGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#166534" />
            <stop offset="55%" stopColor="#4d7c0f" />
            <stop offset="100%" stopColor="#a3e635" />
          </linearGradient>
        </defs>
        <path
          d="M12 78 C22 46, 52 16, 108 10 C98 52, 68 80, 18 76 Z"
          fill="url(#heroLeafGrad)"
        />
        <path
          d="M8 82 C36 60, 68 35, 104 13"
          stroke="#d9f99d"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
        <path
          d="M38 60 L48 40 M55 48 L67 30 M71 36 L82 22 M44 58 L62 60 M60 46 L76 47"
          stroke="#d9f99d"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.45"
        />
      </svg>
    </div>
  );
};
