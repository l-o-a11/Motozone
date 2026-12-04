import React from 'react';
import { PART_SYSTEM_GROUPS } from '../../data/motorcycleParts';

export default function MotorcycleHotspots({
  parts,
  selectedPartId,
  hoveredPartId,
  showHotspots,
  onSelectPart,
  onHoverPart,
  flipped = false,
}) {
  if (!showHotspots) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {parts.map((part) => {
        const isSelected = selectedPartId === part.id;
        const isHovered = hoveredPartId === part.id;
        const group = PART_SYSTEM_GROUPS.find((g) => g.id === part.systemGroup);
        const leftPct = flipped ? 100 - part.hotspot.x : part.hotspot.x;

        return (
          <div
            key={part.id}
            style={{
              left: `${leftPct}%`,
              top: `${part.hotspot.y}%`,
            }}
            className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
          >
            {/* Selection pulse ring */}
            {(isSelected || isHovered) && (
              <span
                className="absolute inset-0 -m-2 rounded-full border-2 border-[#2F2FE4] animate-pulse-ring"
                style={{ borderColor: group?.color || '#2F2FE4' }}
              />
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectPart(part.id);
              }}
              onMouseEnter={() => onHoverPart(part.id)}
              onMouseLeave={() => onHoverPart(null)}
              aria-label={`Seleccionar parte ${part.number}: ${part.name}`}
              className={`group relative flex items-center justify-center rounded-full font-display text-[11px] font-bold transition-all duration-300 ${
                isSelected
                  ? 'h-8 w-8 scale-110 bg-[#2F2FE4] text-white ring-4 ring-[#2F2FE4]/40 shadow-neon-strong'
                  : isHovered
                  ? 'h-7 w-7 scale-110 bg-[#162E93] text-white ring-2 ring-[#2F2FE4]'
                  : 'h-6 w-6 bg-[#080616]/85 text-indigo-100 border border-[#2F2FE4]/75 hover:bg-[#2F2FE4] hover:scale-110'
              }`}
            >
              {part.number}
            </button>

            {/* Floating label */}
            {(isSelected || isHovered) && (
              <div className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[#2F2FE4]/60 bg-[#080616]/95 px-2.5 py-1 text-[11px] font-bold text-white shadow-neon backdrop-blur-md">
                {part.number}. {part.name}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
