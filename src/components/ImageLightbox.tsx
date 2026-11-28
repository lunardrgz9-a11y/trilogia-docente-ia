import { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';

interface ImageLightboxProps {
  src: string;
  alt: string;
  title: string;
  externalUrl?: string;
  actionLabel?: string;
  onClose: () => void;
}

export function ImageLightbox({
  src,
  alt,
  title,
  externalUrl,
  actionLabel,
  onClose,
}: ImageLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-[#0F2942]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full max-h-[92vh] bg-white rounded-2xl border border-[#DBEAFE] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <h3 className="text-sm sm:text-base font-semibold text-[#0F2942] truncate">
            {title}
          </h3>
          <div className="flex items-center gap-2 shrink-0">
            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0284C7] text-white hover:bg-[#0369A1] transition-colors whitespace-nowrap"
              >
                <span>{actionLabel || 'Abrir enlace'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista ampliada"
              className="h-9 w-9 rounded-lg flex items-center justify-center text-[#475569] hover:text-[#0F2942] hover:bg-[#E2E8F0]/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-auto p-4 sm:p-6 bg-[#F8FAFC] flex justify-center">
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            className="max-w-full h-auto rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
