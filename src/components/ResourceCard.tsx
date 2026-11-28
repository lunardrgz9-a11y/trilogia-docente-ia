import { useState } from 'react';
import { Download, ExternalLink, Maximize2 } from 'lucide-react';
import { ResourceItem } from '../data/resources';
import { AudioPlayer } from './AudioPlayer';

interface ResourceCardProps {
  resource: ResourceItem;
  isHighlighted?: boolean;
  onOpenImage: (item: {
    src: string;
    alt: string;
    title: string;
    externalUrl?: string;
    actionLabel?: string;
  }) => void;
}

export function ResourceCard({
  resource,
  isHighlighted = false,
  onOpenImage,
}: ResourceCardProps) {
  const [imageError, setImageError] = useState(false);

  const highlightRing = isHighlighted
    ? 'ring-2 ring-[#0284C7] ring-offset-2 ring-offset-[#F8FAFC]'
    : '';

  const baseCardClass = `bg-white rounded-2xl border border-[#DCE8F5] transition-shadow duration-200 hover:border-[#BAE6FD] ${highlightRing}`;

  // ── 1. EXTERNAL LINK CARD (Gemini Gem, NotebookLM, Gemini Share) ──────────
  if (resource.kind === 'link') {
    const isOrangeAccent = resource.category === 'ejecucion';
    return (
      <article
        id={resource.id}
        className={`${baseCardClass} p-6 flex flex-col justify-between gap-5`}
      >
        <div>
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span>{resource.formatLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{resource.platformLabel}</span>
          </div>

          <h3 className="mt-2.5 text-lg font-semibold text-[#0F2942] leading-snug">
            {resource.title}
          </h3>

          <p className="mt-2 text-sm text-[#475569] leading-relaxed">
            {resource.description}
          </p>
        </div>

        <div className="pt-2">
          <a
            href={resource.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
              isOrangeAccent
                ? 'bg-[#FFF7ED] text-[#C2410C] border border-[#FED7AA] hover:bg-[#FFEDD5]'
                : 'bg-[#EFF6FF] text-[#0369A1] border border-[#BFDBFE] hover:bg-[#DBEAFE]'
            }`}
          >
            <span>{resource.actionLabel || 'Abrir recurso'}</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </article>
    );
  }

  // ── 2. VIDEO EMBED CARD ───────────────────────────────────────────────────
  if (resource.kind === 'video') {
    return (
      <article id={resource.id} className={`${baseCardClass} p-6 flex flex-col gap-4`}>
        <div>
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span>{resource.formatLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{resource.platformLabel}</span>
          </div>
          <h3 className="mt-2 text-lg font-semibold text-[#0F2942] leading-snug">
            {resource.title}
          </h3>
          <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
            {resource.description}
          </p>
        </div>

        <div className="rounded-xl overflow-hidden bg-[#0F2942] border border-[#E2E8F0]">
          <video
            controls
            preload="metadata"
            playsInline
            className="w-full aspect-video object-contain bg-[#0F2942]"
            aria-label={resource.title}
          >
            <source src={resource.mediaUrl} type="video/mp4" />
            Tu navegador no admite la reproducción de video.
          </video>
        </div>
      </article>
    );
  }

  // ── 3. AUDIO PODCAST EMBED CARD ───────────────────────────────────────────
  if (resource.kind === 'audio' && resource.mediaUrl) {
    return (
      <article
        id={resource.id}
        className={`${baseCardClass} p-6 flex flex-col justify-between gap-5`}
      >
        <div>
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span>{resource.formatLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{resource.platformLabel}</span>
          </div>
          <h3 className="mt-2 text-lg font-semibold text-[#0F2942] leading-snug">
            {resource.title}
          </h3>
          <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
            {resource.description}
          </p>
        </div>

        <AudioPlayer src={resource.mediaUrl} title={resource.title} />
      </article>
    );
  }

  // ── 4. PDF EMBED CARD ─────────────────────────────────────────────────────
  if (resource.kind === 'pdf' && resource.mediaUrl) {
    return (
      <article id={resource.id} className={`${baseCardClass} p-6 flex flex-col gap-5`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <span>{resource.formatLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{resource.platformLabel}</span>
            </div>
            <h3 className="mt-2 text-xl font-semibold text-[#0F2942] leading-snug">
              {resource.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
              {resource.description}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={resource.mediaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-[#EFF6FF] text-[#0369A1] border border-[#BFDBFE] hover:bg-[#DBEAFE] transition-colors whitespace-nowrap"
            >
              <span>Abrir PDF</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={resource.mediaUrl}
              download
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-[#FFF7ED] text-[#C2410C] border border-[#FED7AA] hover:bg-[#FFEDD5] transition-colors whitespace-nowrap"
            >
              <span>Descargar</span>
              <Download className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden border border-[#DCE8F5] bg-[#F8FAFC]">
          <iframe
            src={`${resource.mediaUrl}#view=FitH`}
            title={resource.title}
            className="w-full h-[520px] sm:h-[600px] bg-white"
          />
        </div>
      </article>
    );
  }

  // ── 5. INFOGRAPHIC IMAGE CARD ─────────────────────────────────────────────
  if (resource.kind === 'image' && resource.mediaUrl) {
    return (
      <article id={resource.id} className={`${baseCardClass} p-6 flex flex-col gap-4`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <span>{resource.formatLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{resource.platformLabel}</span>
            </div>
            <h3 className="mt-2 text-lg font-semibold text-[#0F2942] leading-snug">
              {resource.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
              {resource.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenImage({
                src: resource.mediaUrl!,
                alt: resource.title,
                title: resource.title,
              })
            }
            aria-label={`Ampliar ${resource.title}`}
            className="h-10 px-3.5 rounded-xl shrink-0 inline-flex items-center gap-1.5 text-xs font-medium bg-[#EFF6FF] text-[#0369A1] border border-[#BFDBFE] hover:bg-[#DBEAFE] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Ampliar</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            onOpenImage({
              src: resource.mediaUrl!,
              alt: resource.title,
              title: resource.title,
            })
          }
          className="group relative rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] cursor-zoom-in text-left"
        >
          {imageError ? (
            <div className="h-96 flex items-center justify-center bg-[#EFF6FF] text-sm text-[#475569] p-6 text-center">
              {resource.title}
            </div>
          ) : (
            <img
              src={resource.mediaUrl}
              alt={resource.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full max-h-[560px] object-contain mx-auto transition-transform duration-200 group-hover:scale-[1.01]"
            />
          )}
        </button>
      </article>
    );
  }

  // ── 6. GEMINI SKILL + USAGE INFOGRAPHIC CARD ──────────────────────────────
  if (resource.kind === 'image-link' && resource.mediaUrl) {
    return (
      <article id={resource.id} className={`${baseCardClass} p-6 flex flex-col gap-4`}>
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <span>{resource.formatLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{resource.platformLabel}</span>
            </div>
            <h3 className="mt-2 text-lg font-semibold text-[#0F2942] leading-snug">
              {resource.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
              {resource.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {resource.externalUrl && (
            <a
              href={resource.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#0284C7] text-white hover:bg-[#0369A1] transition-colors whitespace-nowrap"
            >
              <span>{resource.actionLabel || 'Abrir Skill'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          <button
            type="button"
            onClick={() =>
              onOpenImage({
                src: resource.mediaUrl!,
                alt: resource.title,
                title: resource.title,
                externalUrl: resource.externalUrl,
                actionLabel: resource.actionLabel,
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-[#FFF7ED] text-[#C2410C] border border-[#FED7AA] hover:bg-[#FFEDD5] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-4 h-4" />
            <span>Ampliar guía</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            onOpenImage({
              src: resource.mediaUrl!,
              alt: resource.title,
              title: resource.title,
              externalUrl: resource.externalUrl,
              actionLabel: resource.actionLabel,
            })
          }
          className="group relative rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] cursor-zoom-in text-left"
        >
          {imageError ? (
            <div className="h-96 flex items-center justify-center bg-[#FFF7ED] text-sm text-[#475569] p-6 text-center">
              {resource.title}
            </div>
          ) : (
            <img
              src={resource.mediaUrl}
              alt={resource.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full max-h-[560px] object-contain mx-auto transition-transform duration-200 group-hover:scale-[1.01]"
            />
          )}
        </button>
      </article>
    );
  }

  // ── 7. EXTERNAL IFRAME EMBED CARD (Gamma & Google Sites Taller) ───────────
  return (
    <article id={resource.id} className={`${baseCardClass} p-6 flex flex-col gap-5`}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span>{resource.formatLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{resource.platformLabel}</span>
          </div>
          <h3 className="mt-2 text-xl font-semibold text-[#0F2942] leading-snug">
            {resource.title}
          </h3>
          <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
            {resource.description}
          </p>
        </div>

        {resource.externalUrl && (
          <a
            href={resource.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#EFF6FF] text-[#0369A1] border border-[#BFDBFE] hover:bg-[#DBEAFE] transition-colors shrink-0 whitespace-nowrap"
          >
            <span>{resource.actionLabel || 'Abrir en nueva pestaña'}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>

      <div className="rounded-xl overflow-hidden border border-[#DCE8F5] bg-[#F8FAFC]">
        <iframe
          src={resource.embedUrl}
          title={resource.title}
          allow="fullscreen"
          allowFullScreen
          loading="lazy"
          className="w-full h-[460px] sm:h-[560px] bg-white"
        />
      </div>
    </article>
  );
}
