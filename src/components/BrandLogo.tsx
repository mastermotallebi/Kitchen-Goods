import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className={`${
            compact ? 'w-8 h-8 rounded-lg' : 'w-10 h-10 rounded-xl'
          } aspect-square object-contain shrink-0`}
          referrerPolicy="no-referrer"
        />
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-xl shrink-0 font-extrabold ${
            compact ? 'w-8 h-8 text-xs' : 'w-10 h-10 text-sm'
          } ${
            isLightText
              ? 'bg-white text-[var(--brand-dark)]'
              : 'bg-[var(--brand-dark)] text-white'
          }`}
          aria-hidden="true"
        >
          ک
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-xs sm:text-sm max-w-[175px] truncate' : 'text-sm lg:text-base'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.14em] mt-1 ${
              isLightText ? 'text-zinc-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
