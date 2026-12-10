import React from 'react';

const WISTIA_EMBED_URL = 'https://fast.wistia.net/embed/iframe/bs35nkisyw';

export const VslBanner: React.FC = () => {
  return (
    <div className="mx-auto mt-16 max-w-5xl">
      <div className="mb-6 text-center">
        <p className="text-xs font-semibold tracking-[0.16em] text-secondary uppercase">
          Vídeo · Formato 16:9
        </p>
        <h2 className="mt-2 font-display text-3xl text-primary md:text-4xl text-balance">
          Depoimentos de Clientes!
        </h2>
      </div>

      <div className="card-shadow relative aspect-video w-full overflow-hidden rounded-3xl border border-outline-variant/30 bg-foreground">
        <iframe
          src={WISTIA_EMBED_URL}
          title="Depoimentos de Clientes — Beleza Natural Vol. 2"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
    </div>
  );
};
