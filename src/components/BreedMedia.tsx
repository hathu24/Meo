import React, { useState } from 'react';
import { CatBreed } from '../data/catBreeds';

interface BreedMediaProps {
  breed: CatBreed;
  aspectClass?: string;
  showPlateHeader?: boolean;
}

const ZoologicalPlate: React.FC<{ breed: CatBreed; showPlateHeader?: boolean }> = ({
  breed,
  showPlateHeader = true,
}) => {
  const [primarySwatch, secondarySwatch] = breed.colorSwatches;

  return (
    <div className="relative w-full h-full bg-[#F3EFE6] flex flex-col justify-between p-5 select-none overflow-hidden border border-[#DFD8CA]">
      {/* Subtle archival measurement grid */}
      <div
        className="absolute inset-0 opacity-[0.18] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #A8A29E 1px, transparent 1px), linear-gradient(to bottom, #A8A29E 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {showPlateHeader && (
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-wider text-[#57534E] border-b border-[#D6CFC2] pb-2">
          <span className="tabular-nums">BẢN KÝ HỌA · {breed.catalogCode}</span>
          <span>{breed.englishName.toUpperCase()}</span>
        </div>
      )}

      {/* Bespoke anatomical silhouette & coat pattern plate */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-2">
        <svg
          viewBox="0 0 280 180"
          className="w-full h-full max-h-[190px]"
          role="img"
          aria-label={`Ký họa hình thái ${breed.name}`}
        >
          {/* Technical focal ring */}
          <circle
            cx="140"
            cy="92"
            r="68"
            fill="#FAF8F4"
            stroke="#C7BFB0"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line x1="36" y1="152" x2="244" y2="152" stroke="#B8B0A0" strokeWidth="1" />

          {breed.plateVariant === 'ragdoll' && (
            <g>
              {/* Fluffy bushy tail */}
              <path
                d="M174 128 C215 126, 232 95, 224 68 C218 55, 204 62, 202 82 C199 102, 186 114, 170 116 Z"
                fill={secondarySwatch || '#7C6250'}
                opacity="0.88"
              />
              {/* Seated plush body */}
              <path
                d="M104 152 L106 112 C106 86, 122 72, 140 72 C162 72, 178 90, 178 124 L178 152 Z"
                fill={primarySwatch || '#FAF7F2'}
                stroke="#44403C"
                strokeWidth="1.5"
              />
              {/* Neck ruff */}
              <path
                d="M116 84 Q140 100 164 84 Q158 70 140 68 Q122 70 116 84 Z"
                fill="#FFFFFF"
                stroke="#78716C"
                strokeWidth="1"
              />
              {/* Head with ears */}
              <path
                d="M116 64 L112 36 L130 48 Q140 45 150 48 L168 36 L164 64 C166 78, 154 88, 140 88 C126 88, 114 78, 116 64 Z"
                fill={primarySwatch || '#FAF7F2'}
                stroke="#44403C"
                strokeWidth="1.5"
              />
              {/* Bicolor inverted V mask */}
              <path d="M116 64 L114 40 L134 54 L126 76 Z" fill={secondarySwatch || '#7C6250'} opacity="0.82" />
              <path d="M164 64 L166 40 L146 54 L154 76 Z" fill={secondarySwatch || '#7C6250'} opacity="0.82" />
              {/* Blue Ragdoll eyes */}
              <ellipse cx="130" cy="65" rx="4.2" ry="3.4" fill="#2563EB" />
              <ellipse cx="150" cy="65" rx="4.2" ry="3.4" fill="#2563EB" />
              <circle cx="130" cy="65" r="1.4" fill="#0F172A" />
              <circle cx="150" cy="65" r="1.4" fill="#0F172A" />
              {/* Pink nose */}
              <polygon points="137,72 143,72 140,76" fill="#E19B9B" />
            </g>
          )}

          {breed.plateVariant === 'bengal' && (
            <g>
              {/* Muscular curved tail */}
              <path
                d="M174 134 C210 132, 224 114, 218 86"
                fill="none"
                stroke={primarySwatch || '#C68B45'}
                strokeWidth="11"
                strokeLinecap="round"
              />
              <path
                d="M174 134 C210 132, 224 114, 218 86"
                fill="none"
                stroke="#44403C"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {/* Athletic walking/prowling silhouette */}
              <path
                d="M92 152 L96 116 C96 90, 118 76, 142 78 C164 80, 180 96, 180 124 L178 152 L162 152 L162 126 L124 126 L122 152 Z"
                fill={primarySwatch || '#C68B45'}
                stroke="#292524"
                strokeWidth="1.5"
              />
              {/* Head */}
              <path
                d="M94 74 L90 46 L108 58 Q118 54 128 58 L142 46 L140 74 C140 86, 128 94, 116 94 C104 94, 94 86, 94 74 Z"
                fill={primarySwatch || '#C68B45'}
                stroke="#292524"
                strokeWidth="1.5"
              />
              {/* Rosette leopard spots */}
              <g fill="#5C3A1E" stroke="#292524" strokeWidth="1">
                <ellipse cx="136" cy="96" rx="5.5" ry="4" />
                <ellipse cx="152" cy="102" rx="6" ry="4.5" />
                <ellipse cx="144" cy="114" rx="5" ry="3.8" />
                <ellipse cx="164" cy="116" rx="5.5" ry="4" />
                <ellipse cx="122" cy="108" rx="4.8" ry="3.5" />
              </g>
              {/* Sharp emerald eyes */}
              <ellipse cx="107" cy="72" rx="3.8" ry="3" fill="#15803D" />
              <ellipse cx="125" cy="72" rx="3.8" ry="3" fill="#15803D" />
              <circle cx="107" cy="72" r="1.4" fill="#1C1917" />
              <circle cx="125" cy="72" r="1.4" fill="#1C1917" />
              <polygon points="113,80 119,80 116,83" fill="#9A3412" />
            </g>
          )}

          {breed.plateVariant === 'sphynx' && (
            <g>
              {/* Slender whip tail */}
              <path
                d="M170 136 C204 134, 214 106, 206 78 C202 68, 194 72, 198 84"
                fill="none"
                stroke={primarySwatch || '#E7C6B9'}
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M170 136 C204 134, 214 106, 206 78"
                fill="none"
                stroke="#57534E"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              {/* Sleek pear-shaped body */}
              <path
                d="M110 152 L114 114 C114 88, 126 76, 140 76 C158 76, 172 96, 170 130 L166 152 Z"
                fill={primarySwatch || '#E7C6B9'}
                stroke="#57534E"
                strokeWidth="1.5"
              />
              {/* Skin fold lines on shoulder/neck */}
              <path d="M126 84 Q140 90 154 84" fill="none" stroke="#B68B7D" strokeWidth="1.2" />
              <path d="M124 91 Q140 97 156 91" fill="none" stroke="#B68B7D" strokeWidth="1.2" />
              {/* Large iconic Sphynx bat ears + angular head */}
              <path
                d="M118 62 L98 28 L128 46 Q140 43 152 46 L182 28 L162 62 C162 76, 152 84, 140 84 C128 84, 118 76, 118 62 Z"
                fill={primarySwatch || '#E7C6B9'}
                stroke="#57534E"
                strokeWidth="1.5"
              />
              {/* Inner ear curves */}
              <path d="M106 36 L122 50 L118 58 Z" fill="#D4A59A" />
              <path d="M174 36 L158 50 L162 58 Z" fill="#D4A59A" />
              {/* Forehead wrinkles */}
              <path d="M132 51 Q140 54 148 51" fill="none" stroke="#B68B7D" strokeWidth="1" />
              <path d="M134 55 Q140 57 146 55" fill="none" stroke="#B68B7D" strokeWidth="1" />
              {/* Lemon-shaped eyes */}
              <ellipse cx="130" cy="64" rx="4.5" ry="3.5" fill="#D97706" />
              <ellipse cx="150" cy="64" rx="4.5" ry="3.5" fill="#D97706" />
              <circle cx="130" cy="64" r="1.5" fill="#1C1917" />
              <circle cx="150" cy="64" r="1.5" fill="#1C1917" />
              <polygon points="137,71 143,71 140,75" fill="#C0847E" />
            </g>
          )}

          {breed.plateVariant === 'tabby-vn' && (
            <g>
              {/* Upright curved tail */}
              <path
                d="M170 134 C205 130, 218 102, 210 68"
                fill="none"
                stroke="#8E7B68"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                d="M170 134 C205 130, 218 102, 210 68"
                fill="none"
                stroke="#292524"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {/* Lithe domestic body */}
              <path
                d="M108 152 L110 112 C110 88, 124 76, 140 76 C158 76, 172 94, 172 126 L170 152 Z"
                fill="#A89682"
                stroke="#292524"
                strokeWidth="1.5"
              />
              {/* Mackerel tabby stripes */}
              <path d="M120 96 Q130 100 124 114" fill="none" stroke="#3F362E" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M158 96 Q148 100 154 114" fill="none" stroke="#3F362E" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M118 122 Q130 124 124 136" fill="none" stroke="#3F362E" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M162 122 Q150 124 156 136" fill="none" stroke="#3F362E" strokeWidth="2.5" strokeLinecap="round" />
              {/* Alert head and upright pointed ears */}
              <path
                d="M118 62 L112 34 L130 48 Q140 45 150 48 L168 34 L162 62 C164 76, 152 86, 140 86 C128 86, 116 76, 118 62 Z"
                fill="#A89682"
                stroke="#292524"
                strokeWidth="1.5"
              />
              {/* Iconic Tabby "M" mark on forehead */}
              <path
                d="M132 56 L135 50 L140 55 L145 50 L148 56"
                fill="none"
                stroke="#292524"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Bright amber-green eyes */}
              <ellipse cx="130" cy="65" rx="4" ry="3.2" fill="#CA8A04" />
              <ellipse cx="150" cy="65" rx="4" ry="3.2" fill="#CA8A04" />
              <circle cx="130" cy="65" r="1.4" fill="#1C1917" />
              <circle cx="150" cy="65" r="1.4" fill="#1C1917" />
              <polygon points="137,72 143,72 140,76" fill="#C26D63" />
            </g>
          )}

          {/* Fallback plate for photographed breeds if image ever fails */}
          {!['ragdoll', 'bengal', 'sphynx', 'tabby-vn'].includes(breed.plateVariant) && (
            <g>
              <path
                d="M108 152 L112 108 C112 86, 125 74, 140 74 C156 74, 170 92, 170 124 L168 152 Z"
                fill={primarySwatch || '#9CA3AF'}
                stroke="#292524"
                strokeWidth="1.5"
              />
              <path
                d="M116 62 L112 36 L130 48 Q140 45 150 48 L168 36 L164 62 C164 76, 152 86, 140 86 C128 86, 116 76, 116 62 Z"
                fill={primarySwatch || '#9CA3AF'}
                stroke="#292524"
                strokeWidth="1.5"
              />
              <circle cx="130" cy="65" r="3.5" fill="#D97706" />
              <circle cx="150" cy="65" r="3.5" fill="#D97706" />
            </g>
          )}
        </svg>
      </div>

      {/* Pigment swatches & anatomical caption */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#D6CFC2] pt-2.5">
        <div className="flex items-center gap-1.5">
          {breed.colorSwatches.map((hex) => (
            <span
              key={hex}
              className="w-3.5 h-3.5 border border-[#78716C]/50 inline-block"
              style={{ backgroundColor: hex }}
              title={`Sắc lông ${hex}`}
            />
          ))}
        </div>
        <span className="text-[11px] font-mono text-[#57534E] tabular-nums">{breed.weightRange}</span>
      </div>
    </div>
  );
};

export const BreedMedia: React.FC<BreedMediaProps> = ({
  breed,
  aspectClass = 'aspect-[4/3]',
  showPlateHeader = true,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`relative w-full overflow-hidden bg-[#EFECE5] ${aspectClass}`}>
      {breed.imageUrl && !imgError ? (
        <img
          src={breed.imageUrl}
          alt={`${breed.name} (${breed.englishName}) — ${breed.coatCategoryLabel}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <ZoologicalPlate breed={breed} showPlateHeader={showPlateHeader} />
      )}
    </div>
  );
};
