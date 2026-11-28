import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  RESOURCES,
  ResourceItem,
  getCategoryMeta,
  getResourcesByCategory,
} from './data/resources';
import { ResourceCard } from './components/ResourceCard';
import { ImageLightbox } from './components/ImageLightbox';

interface LightboxState {
  src: string;
  alt: string;
  title: string;
  externalUrl?: string;
  actionLabel?: string;
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedResourceId, setHighlightedResourceId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const resourceCounts = useMemo(() => {
    return {
      planeacion: getResourcesByCategory('planeacion').length,
      ejecucion: getResourcesByCategory('ejecucion').length,
      evaluacion: getResourcesByCategory('evaluacion').length,
    };
  }, []);

  const searchResults = useMemo(() => {
    const trimmed = normalizeText(searchQuery.trim());
    if (!trimmed) return [];

    const terms = trimmed.split(/\s+/).filter(Boolean);

    return RESOURCES.filter((item) => {
      const categoryName = getCategoryMeta(item.category).name;
      const haystack = normalizeText(
        [
          item.title,
          item.description,
          item.formatLabel,
          item.platformLabel,
          categoryName,
          ...item.keywords,
        ].join(' ')
      );
      return terms.every((term) => haystack.includes(term));
    });
  }, [searchQuery]);

  // Scroll to highlighted resource when arriving from global search
  useEffect(() => {
    if (!highlightedResourceId || !activeCategory) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(highlightedResourceId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);

    const clearHighlight = window.setTimeout(() => {
      setHighlightedResourceId(null);
    }, 2600);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(clearHighlight);
    };
  }, [highlightedResourceId, activeCategory]);

  const openCategory = (category: CategoryId, focusResourceId?: string) => {
    setActiveCategory(category);
    if (focusResourceId) {
      setHighlightedResourceId(focusResourceId);
    } else {
      setHighlightedResourceId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goHomeAndFocusSearch = () => {
    setActiveCategory(null);
    setHighlightedResourceId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 100);
  };

  const goHome = () => {
    setActiveCategory(null);
    setHighlightedResourceId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCategoryContent = (category: CategoryId) => {
    const items = getResourcesByCategory(category);

    if (category === 'planeacion') {
      const videoAbr = items.find((i) => i.id === 'plan-video-abr')!;
      const gem = items.find((i) => i.id === 'plan-gem')!;
      const cuaderno = items.find((i) => i.id === 'plan-cuaderno-prompts')!;
      const gamma = items.find((i) => i.id === 'plan-gamma-presentacion')!;
      const videoPres = items.find((i) => i.id === 'plan-video-presentaciones')!;

      return (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ResourceCard
              resource={gem}
              isHighlighted={highlightedResourceId === gem.id}
              onOpenImage={setLightbox}
            />
            <ResourceCard
              resource={cuaderno}
              isHighlighted={highlightedResourceId === cuaderno.id}
              onOpenImage={setLightbox}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ResourceCard
              resource={videoAbr}
              isHighlighted={highlightedResourceId === videoAbr.id}
              onOpenImage={setLightbox}
            />
            <ResourceCard
              resource={videoPres}
              isHighlighted={highlightedResourceId === videoPres.id}
              onOpenImage={setLightbox}
            />
          </div>

          <ResourceCard
            resource={gamma}
            isHighlighted={highlightedResourceId === gamma.id}
            onOpenImage={setLightbox}
          />
        </div>
      );
    }

    if (category === 'ejecucion') {
      const podcasts = items.filter((i) => i.kind === 'audio');
      const pdfItem = items.find((i) => i.kind === 'pdf')!;
      const links = items.filter((i) => i.kind === 'link');

      return (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {podcasts.map((item) => (
              <ResourceCard
                key={item.id}
                resource={item}
                isHighlighted={highlightedResourceId === item.id}
                onOpenImage={setLightbox}
              />
            ))}
          </div>

          <ResourceCard
            resource={pdfItem}
            isHighlighted={highlightedResourceId === pdfItem.id}
            onOpenImage={setLightbox}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {links.map((item) => (
              <ResourceCard
                key={item.id}
                resource={item}
                isHighlighted={highlightedResourceId === item.id}
                onOpenImage={setLightbox}
              />
            ))}
          </div>
        </div>
      );
    }

    // Evaluación
    const infografia = items.find((i) => i.id === 'eval-infografia-guia')!;
    const skill = items.find((i) => i.id === 'eval-skill-evaluador')!;
    const taller = items.find((i) => i.id === 'eval-taller')!;

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <ResourceCard
            resource={infografia}
            isHighlighted={highlightedResourceId === infografia.id}
            onOpenImage={setLightbox}
          />
          <ResourceCard
            resource={skill}
            isHighlighted={highlightedResourceId === skill.id}
            onOpenImage={setLightbox}
          />
        </div>

        <ResourceCard
          resource={taller}
          isHighlighted={highlightedResourceId === taller.id}
          onOpenImage={setLightbox}
        />
      </div>
    );
  };

  const currentMeta = activeCategory ? getCategoryMeta(activeCategory) : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F2942]">
      {/* ── Top Bar (Strict 3-Zone Contract) ──────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-[#E2EDF8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={goHome}
            className="text-base sm:text-lg font-bold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#0284C7] transition-colors"
          >
            Trilogía Pedagógica IA
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            <button
              type="button"
              onClick={goHome}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === null
                  ? 'border-[#0284C7] text-[#0F2942]'
                  : 'border-transparent text-[#475569] hover:text-[#0F2942]'
              }`}
            >
              Inicio
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => openCategory(cat.id)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat.id
                    ? cat.accent === 'orange'
                      ? 'border-[#EA580C] text-[#0F2942]'
                      : 'border-[#0284C7] text-[#0F2942]'
                    : 'border-transparent text-[#475569] hover:text-[#0F2942]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={goHomeAndFocusSearch}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-[#EFF6FF] text-[#0369A1] border border-[#BFDBFE] hover:bg-[#DBEAFE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span>Buscar</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Main Content ──────────────────────────────────────────────────── */}
      <main className="flex-1">
        {activeCategory === null ? (
          /* ════════════════════════════════════════════════════════════════
             HOME VIEW: Title + General Search + ONLY the 3 Moments
          ════════════════════════════════════════════════════════════════ */
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            {/* Hero & Search */}
            <section className="max-w-3xl mx-auto text-center">
              <h1
                className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#0F2942] leading-[1.18]"
                style={{ textWrap: 'balance' }}
              >
                Trilogía Pedagógica Docente con IA: Creación de recursos para planear, ejecutar y evaluar
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mx-auto">
                Portafolio de capacitación docente con recursos creados con inteligencia artificial para los tres momentos de la clase.
              </p>

              {/* General Search Bar */}
              <div className="mt-9 max-w-xl mx-auto">
                <label htmlFor="buscador-general" className="sr-only">
                  Buscar recursos en todo el portafolio
                </label>
                <div className="relative flex items-center">
                  <Search
                    aria-hidden="true"
                    className="w-5 h-5 text-[#64748B] absolute left-4 pointer-events-none"
                  />
                  <input
                    ref={searchInputRef}
                    id="buscador-general"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar recursos por tema, formato o herramienta..."
                    className="w-full h-13 pl-12 pr-11 rounded-2xl bg-white border border-[#CBD5E1] text-sm sm:text-base text-[#0F2942] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0284C7] focus:ring-4 focus:ring-[#E0F2FE] transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Limpiar búsqueda"
                      className="absolute right-3 h-8 w-8 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#0F2942] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* Conditional Search Results vs. The 3 Moments */}
            {searchQuery.trim() ? (
              <section aria-live="polite" className="mt-12 max-w-4xl mx-auto">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
                  <p className="text-sm text-[#475569] tabular-nums">
                    {searchResults.length === 1
                      ? '1 recurso encontrado'
                      : `${searchResults.length} recursos encontrados`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-sm font-medium text-[#0284C7] hover:text-[#0369A1] cursor-pointer whitespace-nowrap"
                  >
                    Ver los 3 momentos
                  </button>
                </div>

                {searchResults.length === 0 ? (
                  <div className="mt-8 rounded-2xl bg-white border border-[#DCE8F5] p-10 text-center">
                    <p className="text-base font-medium text-[#0F2942]">
                      No se encontraron recursos para “{searchQuery.trim()}”.
                    </p>
                    <p className="mt-2 text-sm text-[#64748B]">
                      Prueba con términos como podcast, video, Gamma, Gemini, PDF, ABR o rúbrica.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="mt-5 inline-flex items-center px-4 py-2 rounded-xl text-sm font-medium bg-[#EFF6FF] text-[#0369A1] border border-[#BFDBFE] hover:bg-[#DBEAFE] transition-colors cursor-pointer"
                    >
                      Limpiar búsqueda
                    </button>
                  </div>
                ) : (
                  <ul className="mt-6 space-y-4">
                    {searchResults.map((item: ResourceItem) => {
                      const cat = getCategoryMeta(item.category);
                      return (
                        <li
                          key={item.id}
                          className="rounded-2xl bg-white border border-[#DCE8F5] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#BAE6FD] transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                              <span
                                className={
                                  cat.accent === 'orange'
                                    ? 'font-medium text-[#C2410C]'
                                    : 'font-medium text-[#0369A1]'
                                }
                              >
                                {cat.name}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{item.formatLabel}</span>
                              <span aria-hidden="true">·</span>
                              <span>{item.platformLabel}</span>
                            </div>
                            <h2 className="mt-1.5 text-base sm:text-lg font-semibold text-[#0F2942]">
                              {item.title}
                            </h2>
                            <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                              {item.description}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => openCategory(item.category, item.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#EFF6FF] text-[#0369A1] border border-[#BFDBFE] hover:bg-[#DBEAFE] transition-colors shrink-0 whitespace-nowrap cursor-pointer self-start sm:self-center"
                          >
                            <span>Abrir en {cat.name}</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            ) : (
              /* ONLY the 3 Moments on Home Page */
              <section
                aria-label="Los tres momentos de la clase"
                className="mt-14 sm:mt-16"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
                  {CATEGORIES.map((category) => {
                    const count = resourceCounts[category.id];
                    const isBlue = category.accent === 'blue';
                    const isOrange = category.accent === 'orange';

                    const surfaceStyles = isBlue
                      ? 'bg-[#EFF6FF]/65 border-[#BFDBFE] hover:border-[#7DD3FC] hover:bg-[#EFF6FF]'
                      : isOrange
                        ? 'bg-[#FFF7ED]/75 border-[#FED7AA] hover:border-[#FDBA74] hover:bg-[#FFF7ED]'
                        : 'bg-white border-[#CBD5E1] hover:border-[#7DD3FC]';

                    const numberStyles = isOrange
                      ? 'text-[#EA580C]'
                      : 'text-[#0284C7]';

                    const ctaStyles = isOrange
                      ? 'text-[#C2410C] group-hover:text-[#9A3412]'
                      : 'text-[#0369A1] group-hover:text-[#075985]';

                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => openCategory(category.id)}
                        className={`group text-left rounded-2xl border p-7 sm:p-8 flex flex-col justify-between gap-8 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${surfaceStyles}`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs text-[#64748B] tabular-nums">
                            <span className={`font-semibold tracking-wide ${numberStyles}`}>
                              Momento {category.number}
                            </span>
                            <span>{count} recursos</span>
                          </div>

                          <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0F2942]">
                            {category.name}
                          </h2>

                          <p className="mt-3 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                            {category.summary}
                          </p>
                        </div>

                        <div className="pt-5 border-t border-[#0F2942]/8 flex items-center justify-between gap-3">
                          <span className="text-xs text-[#64748B] truncate">
                            {category.formatsPreview}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 ${ctaStyles}`}
                          >
                            <span>Explorar</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        ) : (
          /* ════════════════════════════════════════════════════════════════
             CATEGORY VIEW: Focused resources for the selected moment
          ════════════════════════════════════════════════════════════════ */
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            {/* Back & Category Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#E2EDF8]">
              <button
                type="button"
                onClick={goHome}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0F2942] transition-colors cursor-pointer self-start whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Volver al inicio</span>
              </button>

              {/* Segmented Category Switcher */}
              <div
                role="tablist"
                aria-label="Cambiar momento de clase"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] self-start sm:self-auto"
              >
                {CATEGORIES.map((cat) => {
                  const selected = cat.id === activeCategory;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => openCategory(cat.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        selected
                          ? cat.accent === 'orange'
                            ? 'bg-white text-[#C2410C] shadow-xs'
                            : 'bg-white text-[#0369A1] shadow-xs'
                          : 'text-[#475569] hover:text-[#0F2942]'
                      }`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Header */}
            {currentMeta && (
              <header className="mt-8 mb-10 max-w-3xl">
                <div className="flex items-center gap-2 text-xs text-[#64748B] tabular-nums">
                  <span
                    className={
                      currentMeta.accent === 'orange'
                        ? 'font-semibold text-[#EA580C]'
                        : 'font-semibold text-[#0284C7]'
                    }
                  >
                    Momento {currentMeta.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{resourceCounts[currentMeta.id]} recursos</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentMeta.formatsPreview}</span>
                </div>

                <h1 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2942]">
                  {currentMeta.name}
                </h1>

                <p className="mt-3 text-base text-[#475569] leading-relaxed">
                  {currentMeta.summary}
                </p>
              </header>
            )}

            {/* Category Resources */}
            {renderCategoryContent(activeCategory)}
          </div>
        )}
      </main>

      {/* ── Quiet Minimal Footer ──────────────────────────────────────────── */}
      <footer className="border-t border-[#E2EDF8] bg-white mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <span>Trilogía Pedagógica Docente con IA</span>
          <div className="flex items-center gap-5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => openCategory(cat.id)}
                className="hover:text-[#0F2942] transition-colors cursor-pointer whitespace-nowrap"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* ── Image Zoom Modal ──────────────────────────────────────────────── */}
      {lightbox && (
        <ImageLightbox
          src={lightbox.src}
          alt={lightbox.alt}
          title={lightbox.title}
          externalUrl={lightbox.externalUrl}
          actionLabel={lightbox.actionLabel}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}
