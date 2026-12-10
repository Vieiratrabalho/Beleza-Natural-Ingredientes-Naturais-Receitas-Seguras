import React, { useState } from 'react';
import { Leaf, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import type { IngredientItem, InsidePreview } from '../data/ebookData';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-container via-surface-container to-secondary-container p-6 text-center text-primary ${className}`}
      >
        <Leaf className="mb-2 h-8 w-8 opacity-65" aria-hidden="true" />
        <span className="font-display text-base italic opacity-80">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

export const IngredientIllustration: React.FC<{ id: IngredientItem['id'] }> = ({
  id,
}) => {
  switch (id) {
    case 'aloe':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" fill="#E8EFE7" />
          <path
            d="M32 52C26 42 18 28 20 14C24 22 28 32 32 52Z"
            fill="#4B6E52"
          />
          <path
            d="M32 52C38 42 46 28 44 14C40 22 36 32 32 52Z"
            fill="#668C6D"
          />
          <path
            d="M32 54C28 38 28 22 32 10C36 22 36 38 32 54Z"
            fill="#3B5B42"
          />
          <circle cx="32" cy="40" r="3" fill="#DDEBE0" opacity="0.7" />
        </svg>
      );
    case 'aveia':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" fill="#F3ECE0" />
          <path
            d="M16 36C16 45 23 50 32 50C41 50 48 45 48 36H16Z"
            fill="#9B7752"
          />
          <ellipse cx="26" cy="34" rx="5" ry="2.6" fill="#DEC49A" transform="rotate(-15 26 34)" />
          <ellipse cx="34" cy="33" rx="5" ry="2.6" fill="#CFAF7E" transform="rotate(12 34 33)" />
          <ellipse cx="38" cy="35" rx="4.5" ry="2.4" fill="#E4CEAA" transform="rotate(-8 38 35)" />
          <path d="M26 24L32 15M32 25L39 14" stroke="#B68F59" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'mel':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" fill="#F8EEDB" />
          <path
            d="M21 26C21 21 43 21 43 26V44C43 48 38 51 32 51C26 51 21 48 21 44V26Z"
            fill="#D3922F"
          />
          <path
            d="M24 23C24 20 40 20 40 23"
            stroke="#9C6526"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M32 12V28"
            stroke="#B67C3B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="32" cy="37" r="4" fill="#F5C76B" opacity="0.6" />
        </svg>
      );
    case 'coco':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" fill="#F0EFEA" />
          <circle cx="28" cy="36" r="13" fill="#6D4D37" />
          <circle cx="28" cy="36" r="9.5" fill="#FAF8F4" />
          <circle cx="28" cy="36" r="6" fill="#ECEAE2" />
          <circle cx="43" cy="32" r="9" fill="#5A3F2D" />
          <circle cx="43" cy="32" r="6.5" fill="#FDFCF9" />
        </svg>
      );
    case 'lavanda':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" fill="#EFEBF4" />
          <path d="M24 50L38 18" stroke="#537258" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M32 50L44 22" stroke="#537258" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="36" cy="21" rx="3" ry="4.5" fill="#8C73AE" transform="rotate(20 36 21)" />
          <ellipse cx="33" cy="27" rx="3" ry="4.5" fill="#9A82BA" transform="rotate(20 33 27)" />
          <ellipse cx="30" cy="33" rx="3" ry="4.5" fill="#8C73AE" transform="rotate(20 30 33)" />
          <ellipse cx="43" cy="24" rx="2.6" ry="4" fill="#A48CC4" transform="rotate(25 43 24)" />
          <ellipse cx="40" cy="30" rx="2.6" ry="4" fill="#8C73AE" transform="rotate(25 40 30)" />
        </svg>
      );
  }
};

export const InsidePageMockup: React.FC<{
  preview: InsidePreview;
  onSelect: () => void;
}> = ({ preview, onSelect }) => {
  if (preview.device === 'tablet') {
    return (
      <button
        type="button"
        onClick={onSelect}
        className={`card-shadow group w-full max-w-sm cursor-pointer rounded-2xl border border-outline-variant/30 bg-foreground p-3 text-left transition-transform duration-300 hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${preview.rotationClass}`}
      >
        <div className="rounded-xl bg-surface p-6 text-on-surface">
          <div className="mb-4 flex items-center justify-between border-b border-outline-variant/25 pb-3 text-[11px] font-semibold tracking-[0.14em] text-primary uppercase">
            <span>{preview.badge}</span>
            <span className="tabular-nums text-on-surface-variant">Pág. 14</span>
          </div>
          <h4 className="font-display text-2xl leading-tight text-primary">
            {preview.title}
          </h4>
          <p className="mt-2 text-xs text-on-surface-variant">{preview.subtitle}</p>
          <div className="mt-5 space-y-2.5 border-t border-outline-variant/20 pt-4 text-xs text-on-surface-variant">
            <div className="flex items-center justify-between">
              <span>2 col. (sopa) aveia fina</span>
              <span className="font-medium text-primary">Calmante</span>
            </div>
            <div className="flex items-center justify-between">
              <span>1 col. (sopa) mel puro</span>
              <span className="font-medium text-primary">Umectante</span>
            </div>
            <div className="flex items-center justify-between">
              <span>1 col. (chá) aloe vera</span>
              <span className="font-medium text-primary">Hidratante</span>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-outline-variant/20 pt-3 text-xs font-semibold text-tertiary">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">10 min</span>
            </span>
            <span className="underline underline-offset-4 group-hover:text-primary">
              Ver receita completa
            </span>
          </div>
        </div>
      </button>
    );
  }

  if (preview.device === 'phone') {
    return (
      <button
        type="button"
        onClick={onSelect}
        className={`card-shadow group w-full max-w-[260px] cursor-pointer rounded-[28px] border border-outline-variant/30 bg-primary p-3 text-left transition-transform duration-300 hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${preview.rotationClass}`}
      >
        <div className="rounded-[20px] bg-surface p-5 text-on-surface">
          <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-outline-variant/40" />
          <p className="text-[10px] font-semibold tracking-[0.16em] text-secondary uppercase">
            {preview.badge}
          </p>
          <h4 className="mt-2 font-display text-2xl leading-tight text-primary">
            {preview.title}
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-on-surface-variant">
            {preview.subtitle}
          </p>
          <div className="mt-4 space-y-2 rounded-xl bg-surface-container p-3.5 text-xs text-on-surface-variant">
            <p className="font-semibold text-primary">Modo de preparo:</p>
            <p>01. Misture a aveia ao óleo de coco extra virgem.</p>
            <p>02. Massageie suavemente durante o banho.</p>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs font-semibold text-tertiary">
            <span className="flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Receita 24/50
            </span>
            <span className="underline underline-offset-4 group-hover:text-primary">
              Abrir
            </span>
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`card-shadow group w-full max-w-sm cursor-pointer rounded-xl border border-outline-variant/35 bg-surface p-7 text-left transition-transform duration-300 hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${preview.rotationClass}`}
    >
      <div className="border-b border-outline-variant/25 pb-3 text-[11px] font-semibold tracking-[0.15em] text-tertiary uppercase">
        {preview.badge}
      </div>
      <h4 className="mt-4 font-display text-2xl leading-snug text-primary">
        {preview.title}
      </h4>
      <p className="mt-2 text-xs leading-relaxed text-on-surface-variant">
        {preview.subtitle}
      </p>
      <ul className="mt-5 space-y-2.5 text-xs text-on-surface-variant">
        <li className="flex items-start gap-2">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>Teste uma pequena porção no antebraço antes do uso.</span>
        </li>
        <li className="flex items-start gap-2">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>Prepare em recipientes limpos de vidro ou cerâmica.</span>
        </li>
        <li className="flex items-start gap-2">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>Evite ingredientes cítricos antes da exposição solar.</span>
        </li>
      </ul>
      <div className="mt-5 border-t border-outline-variant/20 pt-3 text-right text-xs font-semibold text-primary underline underline-offset-4 group-hover:text-tertiary">
        Ler amostra do guia
      </div>
    </button>
  );
};
