import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Compass, MapPin, Clock, Eye, Star, Mountain, RefreshCw, X, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  fetchCategoryItems,
  fetchContentCategories,
  mapsUrlFor,
  splitDescription,
} from '../services/contentApi';
import type { ContentCategory, ContentItem } from '../services/contentApi';

const DEFAULT_CATEGORY = 'Popular Locations';

const difficultyClass = (level?: string) => {
  switch (level) {
    case 'Easy':
      return 'bg-emerald-500/90 text-white';
    case 'Medium':
      return 'bg-brand-amber/90 text-black';
    case 'Hard':
      return 'bg-brand-crimson/90 text-white';
    default:
      return 'bg-black/60 text-white';
  }
};

const openInMaps = (item: ContentItem) => {
  window.open(mapsUrlFor(item), '_blank', 'noopener,noreferrer');
};

const CardSkeleton: React.FC = () => (
  <div className="glass-card rounded-3xl overflow-hidden border border-light-border dark:border-dark-border animate-pulse">
    <div className="h-56 bg-light-input dark:bg-dark-surfaceAlt" />
    <div className="p-6 space-y-3">
      <div className="h-3 rounded bg-light-input dark:bg-dark-surfaceAlt w-3/4" />
      <div className="h-3 rounded bg-light-input dark:bg-dark-surfaceAlt w-1/2" />
      <div className="h-9 rounded-xl bg-light-input dark:bg-dark-surfaceAlt" />
    </div>
  </div>
);

// Fade the row out on a side only when there are more cards hidden that way,
// so cards scrolling off the edge don't look cut.
const EDGE_FADE = '72px';
const edgeFade = (left: boolean, right: boolean): React.CSSProperties => {
  if (!left && !right) return {};
  const mask = `linear-gradient(to right, ${left ? `transparent, #000 ${EDGE_FADE}` : '#000'}, ${
    right ? `#000 calc(100% - ${EDGE_FADE}), transparent` : '#000'
  })`;
  return { maskImage: mask, WebkitMaskImage: mask };
};

const PlaceCard: React.FC<{ item: ContentItem; onDetails: (item: ContentItem) => void }> = ({ item, onDetails }) => {
  const { summary } = splitDescription(item.description);
  return (
    <div className="glass-card w-full rounded-3xl overflow-hidden border border-light-border dark:border-dark-border !shadow-[0_10px_30px_-12px_rgba(15,23,42,0.16)] hover:!shadow-[0_18px_40px_-16px_rgba(15,23,42,0.24)] transition-all duration-300 flex flex-col group">
      <div className="relative h-56 overflow-hidden bg-light-input dark:bg-dark-surfaceAlt">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-light-muted dark:text-dark-muted">
            <Mountain className="w-10 h-10" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {item.difficultyLevel && (
          <div className={`absolute top-3 left-3 px-3 py-1 rounded-full backdrop-blur-md font-bold text-[10px] uppercase tracking-wider ${difficultyClass(item.difficultyLevel)}`}>
            {item.difficultyLevel}
          </div>
        )}

        {typeof item.ratings === 'number' && item.ratings > 0 && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full backdrop-blur-md bg-black/60 text-white font-montserrat font-black text-xs">
            <Star className="w-3.5 h-3.5 fill-current text-brand-amber" />
            <span>{item.ratings.toFixed(1)}</span>
          </div>
        )}

        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-montserrat font-bold text-lg text-white leading-tight">{item.title}</h3>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        {summary && (
          <p className="text-xs text-light-muted dark:text-dark-muted line-clamp-2 leading-relaxed">{summary}</p>
        )}

        {item.recommendedDuration && (
          <div className="flex items-center gap-1.5 text-xs font-semibold text-light-text dark:text-dark-text">
            <Clock className="w-3.5 h-3.5 text-brand-amber" />
            <span>Recommended: {item.recommendedDuration}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            onClick={() => onDetails(item)}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-light-border dark:border-dark-border text-xs font-bold text-light-text dark:text-dark-text hover:border-brand-blue transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Details</span>
          </button>
          <button
            onClick={() => openInMaps(item)}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all shadow-sm bg-brand-blue hover:bg-brand-blue-hover text-white"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Open in Maps</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const CuratedDestinations: React.FC = () => {
  const [categories, setCategories] = useState<ContentCategory[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [itemsByCategory, setItemsByCategory] = useState<Record<string, ContentItem[]>>({});
  const [loading, setLoading] = useState(true);
  const [slowServer, setSlowServer] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [activeItem, setActiveItem] = useState<ContentItem | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Load categories once (and on retry).
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    fetchContentCategories(controller.signal)
      .then(cats => {
        setCategories(cats);
        setSelectedId(prev => {
          if (prev && cats.some(c => c.categoryId === prev)) return prev;
          return (cats.find(c => c.name === DEFAULT_CATEGORY) || cats[0])?.categoryId ?? null;
        });
        if (cats.length === 0) setLoading(false);
      })
      .catch(err => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : 'Could not load places');
        setLoading(false);
      });
    return () => controller.abort();
  }, [reloadKey]);

  // Load the selected category's items (cached after the first load).
  useEffect(() => {
    if (!selectedId || itemsByCategory[selectedId]) {
      if (selectedId) setLoading(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    fetchCategoryItems(selectedId, controller.signal)
      .then(items => setItemsByCategory(prev => ({ ...prev, [selectedId]: items })))
      .catch(err => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : 'Could not load places');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [selectedId, itemsByCategory, reloadKey]);

  // The free server can take a while to wake up; say so instead of looking broken.
  useEffect(() => {
    if (!loading) {
      setSlowServer(false);
      return;
    }
    const t = setTimeout(() => setSlowServer(true), 4000);
    return () => clearTimeout(t);
  }, [loading]);

  // Close the details popup with Escape.
  useEffect(() => {
    if (!activeItem) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActiveItem(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeItem]);

  const retry = useCallback(() => setReloadKey(k => k + 1), []);

  // Enable or grey out the arrow buttons depending on where the row is scrolled.
  const updateArrows = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    setCanScrollLeft(row.scrollLeft > 4);
    setCanScrollRight(row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
  }, []);

  // When a category's cards appear, start at the first card and re-check the
  // arrows; also re-check when the window size changes.
  useEffect(() => {
    const row = rowRef.current;
    if (row) row.scrollLeft = 0;
    const frame = requestAnimationFrame(updateArrows);
    window.addEventListener('resize', updateArrows);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', updateArrows);
    };
  }, [selectedId, loading, error, itemsByCategory, updateArrows]);

  // Move the row by roughly one screen of cards.
  const scrollRow = (direction: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    row.scrollBy({ left: direction * row.clientWidth * 0.85, behavior: 'smooth' });
  };

  const items = selectedId ? itemsByCategory[selectedId] ?? [] : [];
  const selectedCategory = categories.find(c => c.categoryId === selectedId);

  return (
    <section id="scenic-routes" className="py-24 relative bg-light-surface/40 dark:bg-dark-bg/80 border-t border-b border-light-border dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-amber/10 text-brand-amber text-xs font-bold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>Explore in the App</span>
            </div>
            <h2 className="font-montserrat font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-light-text dark:text-dark-text">
              Popular Places{' '}
              <span className="text-brand-blue">
                to Ride To.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-light-muted dark:text-dark-muted max-w-md mt-4 md:mt-0">
            {selectedCategory?.description ||
              'The same destinations riders browse in MotoHuddle, from Himalayan passes to beaches, temples and heritage sites.'}
          </p>
        </div>

        {/* Category Tabs (from the API) */}
        {categories.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat.categoryId}
                onClick={() => setSelectedId(cat.categoryId)}
                className={`px-5 py-2.5 rounded-full font-montserrat font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedId === cat.categoryId
                    ? 'bg-brand-blue text-white shadow-glow-blue'
                    : 'bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-white'
                }`}
              >
                {cat.name}
                <span className="ml-1.5 opacity-70">{cat.itemCount}</span>
              </button>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="glass-card rounded-3xl p-8 border border-light-border dark:border-dark-border text-center max-w-lg mx-auto">
            <p className="text-sm text-light-text dark:text-dark-text font-semibold">Couldn't load places right now.</p>
            <p className="text-xs text-light-muted dark:text-dark-muted mt-1">{error}</p>
            <button
              onClick={retry}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Try again
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <>
            {slowServer && (
              <p className="text-xs text-light-muted dark:text-dark-muted mb-4 text-center">
                Waking up the server, this can take up to a minute the first time…
              </p>
            )}
            <div className="flex gap-6 overflow-hidden py-4">
              {[0, 1, 2, 3].map(i => (
                <div key={i} className="w-[300px] sm:w-[340px] shrink-0">
                  <CardSkeleton />
                </div>
              ))}
            </div>
          </>
        )}

        {/* Scrollable Cards Row */}
        {!loading && !error && items.length > 0 && (
          <div className="relative">
            <div
              ref={rowRef}
              onScroll={updateArrows}
              style={edgeFade(canScrollLeft, canScrollRight)}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 scroll-px-4 sm:scroll-px-6 lg:scroll-px-8 pt-4 pb-14 -mb-10"
            >
              {items.map(item => (
                <div key={item.contentId} className="w-[85%] sm:w-[340px] shrink-0 snap-start flex">
                  <PlaceCard item={item} onDetails={setActiveItem} />
                </div>
              ))}
            </div>

            {[
              { dir: -1 as const, enabled: canScrollLeft, Icon: ChevronLeft, label: 'Scroll places left', side: 'left-0 -translate-x-1/2' },
              { dir: 1 as const, enabled: canScrollRight, Icon: ChevronRight, label: 'Scroll places right', side: 'right-0 translate-x-1/2' },
            ].map(({ dir, enabled, Icon, label, side }) => (
              <button
                key={dir}
                onClick={() => scrollRow(dir)}
                disabled={!enabled}
                aria-label={label}
                className={`hidden sm:flex absolute top-1/2 -translate-y-1/2 ${side} z-10 w-11 h-11 items-center justify-center rounded-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-text dark:text-dark-text shadow-lg transition-all hover:border-brand-blue hover:text-brand-blue disabled:opacity-0 disabled:pointer-events-none`}
              >
                <Icon className="w-5 h-5" />
              </button>
            ))}
          </div>
        )}
        {!loading && !error && items.length === 0 && (
          <p className="text-center text-sm text-light-muted dark:text-dark-muted">No places in this category yet.</p>
        )}

        {/* Details Popup */}
        {activeItem && (() => {
          const { summary, body } = splitDescription(activeItem.description);
          const gallery = [...(activeItem.bannerImages || []), ...(activeItem.galleryImages || [])]
            .filter((img, i, arr) => img.url && arr.findIndex(x => x.url === img.url) === i)
            .slice(0, 4);
          return (
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              onClick={() => setActiveItem(null)}
              role="dialog"
              aria-modal="true"
              aria-label={activeItem.title}
            >
              <div
                className="glass-card w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-light-border dark:border-dark-border shadow-2xl relative"
                onClick={e => e.stopPropagation()}
              >
                <button
                  onClick={() => setActiveItem(null)}
                  aria-label="Close"
                  className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/70"
                >
                  <X className="w-4 h-4" />
                </button>

                {gallery.length > 0 && (
                  <div className={`grid gap-1 ${gallery.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                    {gallery.map((img, i) => (
                      <img
                        key={img.url}
                        src={img.url}
                        alt={img.caption || activeItem.title}
                        className={`w-full object-cover ${i === 0 && gallery.length !== 2 ? 'col-span-2 h-52' : 'h-28'}`}
                      />
                    ))}
                  </div>
                )}

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2 text-xs font-bold">
                    {selectedCategory && <span className="text-brand-blue uppercase tracking-wider">{selectedCategory.name}</span>}
                    {activeItem.difficultyLevel && (
                      <span className={`px-2 py-0.5 rounded-full ${difficultyClass(activeItem.difficultyLevel)}`}>
                        {activeItem.difficultyLevel}
                      </span>
                    )}
                    {typeof activeItem.ratings === 'number' && activeItem.ratings > 0 && (
                      <span className="flex items-center gap-1 text-light-text dark:text-dark-text">
                        <Star className="w-3.5 h-3.5 fill-current text-brand-amber" />
                        {activeItem.ratings.toFixed(1)}
                      </span>
                    )}
                  </div>

                  <h3 className="font-montserrat font-black text-2xl text-light-text dark:text-dark-text mb-1">{activeItem.title}</h3>
                  {summary && <p className="text-sm font-semibold text-light-muted dark:text-dark-muted mb-3">{summary}</p>}
                  {body && <p className="text-xs sm:text-sm text-light-muted dark:text-dark-muted leading-relaxed mb-4">{body}</p>}

                  {activeItem.recommendedDuration && (
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-light-text dark:text-dark-text mb-5">
                      <Clock className="w-3.5 h-3.5 text-brand-amber" />
                      <span>Recommended trip: {activeItem.recommendedDuration}</span>
                    </div>
                  )}

                  <button
                    onClick={() => openInMaps(activeItem)}
                    className="w-full py-3 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-montserrat font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Open in Google Maps</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

      </div>
    </section>
  );
};
