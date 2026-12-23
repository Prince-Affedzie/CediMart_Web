// src/components/Home/BrowseByCategory.jsx
'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Shirt, Smartphone, Laptop, Gamepad2, BookOpen, Bed,
  Tv, Armchair, Dumbbell, Watch, UtensilsCrossed,
  Ticket, Bike, Wrench, Package, ArrowRight, GraduationCap,
  Camera, Palette, Hammer, Home, ChevronLeft, ChevronRight,
  Headphones, Flower2, LayoutGrid,
} from 'lucide-react';

// ─── Category list (keys unchanged, so /categories/[key] links keep working) ──
const CATEGORIES = [
  { key: 'fashion',                 label: 'Fashion',          icon: Shirt },
  { key: 'phones and tablets',      label: 'Phones & Tablets', icon: Smartphone },
  { key: 'computers and laptops',   label: 'Computers',        icon: Laptop },
  { key: 'electronics',             label: 'Electronics',      icon: Headphones },
  { key: 'books-course-materials',  label: 'Books & Notes',    icon: BookOpen },
  { key: 'hostel-items',            label: 'Hostel Items',     icon: Bed },
  { key: 'beauty and grooming',     label: 'Beauty',           icon: Flower2 },
  { key: 'gaming',                  label: 'Gaming',           icon: Gamepad2 },
  { key: 'appliances',              label: 'Appliances',       icon: Tv },
  { key: 'furniture',               label: 'Furniture',        icon: Armchair },
  { key: 'food and drinks',         label: 'Food & Drinks',    icon: UtensilsCrossed },
  { key: 'accessories',             label: 'Accessories',      icon: Watch },
  { key: 'sports and fitness',      label: 'Sports',           icon: Dumbbell },
  { key: 'services',                label: 'Services',         icon: Wrench },
  { key: 'tutoring-education',      label: 'Tutoring',         icon: GraduationCap },
  { key: 'photography-media',       label: 'Photography',      icon: Camera },
  { key: 'graphic-design-printing', label: 'Design & Print',   icon: Palette },
  { key: 'repair-services',         label: 'Repairs',          icon: Hammer },
  { key: 'events-catering',         label: 'Events',           icon: Ticket },
  { key: 'accommodation-housing',   label: 'Housing',          icon: Home },
  { key: 'transport and logistics', label: 'Transport',        icon: Bike },
  { key: 'other',                   label: 'Other',            icon: Package },
];

// ── Styles (kept in this file) ──────────────────────────────────────────────
const BBC_CSS = `
.bbc-section {
  --gutter: clamp(16px, 4vw, 80px);
  --bbc-fade: #FDF6EC; /* matches the cream page background */
  max-width: 1280px; margin: 0 auto; padding: 22px var(--gutter) 8px;
  font-family: inherit; /* Inter from the root layout */
}

/* Header */
.bbc-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
.bbc-title { margin: 0; font-size: clamp(18px, 2.2vw, 22px); font-weight: 800; letter-spacing: -.3px; color: #0F2347; }
.bbc-subtitle { margin: 3px 0 0; font-size: 12.5px; font-weight: 500; color: #7D8797; }
.bbc-header-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }

.bbc-arrows { display: none; gap: 6px; }
.bbc-arrow-btn {
  width: 32px; height: 32px; display: grid; place-items: center; cursor: pointer;
  border-radius: 50%; border: 1px solid #EADFCC; background: #fff; color: #0F2347;
  transition: border-color .15s ease, background .15s ease, opacity .15s ease;
}
.bbc-arrow-btn:hover:not(:disabled) { border-color: #0F2347; background: #F5EBDC; }
.bbc-arrow-btn:disabled { opacity: .35; cursor: default; }

.bbc-see-all {
  display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;
  padding: 7px 14px; border-radius: 999px; background: #0F2347;
  font-size: 12.5px; font-weight: 700; color: #fff; text-decoration: none;
  transition: background .15s ease, gap .15s ease;
}
.bbc-see-all:hover { background: #1B3566; gap: 9px; }

/* One scrollable line, edge to edge */
.bbc-strip-wrap { position: relative; margin: 0 calc(-1 * var(--gutter)); }
.bbc-strip-wrap::before,
.bbc-strip-wrap::after {
  content: ''; position: absolute; top: 0; bottom: 8px; width: 36px; z-index: 1;
  pointer-events: none; opacity: 0; transition: opacity .15s ease;
}
.bbc-strip-wrap::before { left: 0;  background: linear-gradient(to right, var(--bbc-fade), transparent); }
.bbc-strip-wrap::after  { right: 0; background: linear-gradient(to left,  var(--bbc-fade), transparent); }
.bbc-strip-wrap.can-left::before  { opacity: 1; }
.bbc-strip-wrap.can-right::after  { opacity: 1; }

.bbc-strip {
  display: flex; flex-wrap: nowrap; gap: 10px;
  padding: 6px var(--gutter) 10px; overflow-x: auto; overflow-y: hidden;
  scroll-behavior: smooth; scroll-snap-type: x proximity; scroll-padding-left: var(--gutter);
  scrollbar-width: none; -ms-overflow-style: none;
  -webkit-overflow-scrolling: touch; overscroll-behavior-x: contain;
}
.bbc-strip::-webkit-scrollbar { display: none; }

/* Tile: rounded square icon block with the label underneath */
.bbc-tile {
  flex: 0 0 auto; width: 84px;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  color: #0F2347; text-decoration: none; scroll-snap-align: start;
}
.bbc-tile-icon {
  width: 68px; height: 68px; display: grid; place-items: center;
  border-radius: 20px; background: #F5EBDC; border: 1px solid #EADFCC; color: #0F2347;
  box-shadow: 0 1px 2px rgba(15,35,71,.05), inset 0 1px 0 rgba(255,255,255,.7);
  transition: transform .18s ease, background .18s ease, border-color .18s ease, box-shadow .18s ease;
}
.bbc-tile-label {
  max-width: 100%; min-height: calc(1.25em * 2);
  font-size: 12px; font-weight: 600; line-height: 1.25; text-align: center;
  overflow-wrap: anywhere;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}

@media (hover: hover) {
  .bbc-tile:hover .bbc-tile-icon {
    transform: translateY(-3px); background: #fff; border-color: rgba(15,35,71,.28);
    box-shadow: 0 12px 22px -12px rgba(15,35,71,.35);
  }
  .bbc-arrows { display: flex; }
}
.bbc-tile:active .bbc-tile-icon { transform: scale(.94); }
.bbc-tile:focus-visible,
.bbc-see-all:focus-visible,
.bbc-arrow-btn:focus-visible { outline: 2px solid #0F2347; outline-offset: 3px; border-radius: 14px; }

@media (max-width: 640px) {
  .bbc-section { padding-top: 16px; }
  .bbc-subtitle { display: none; }
  .bbc-strip { gap: 6px; }
  .bbc-tile { width: 76px; gap: 7px; }
  .bbc-tile-icon { width: 60px; height: 60px; border-radius: 18px; }
  .bbc-tile-icon svg { width: 24px; height: 24px; }
  .bbc-tile-label { font-size: 11.5px; }
}

@media (prefers-reduced-motion: reduce) {
  .bbc-strip { scroll-behavior: auto; }
  .bbc-tile-icon, .bbc-see-all, .bbc-arrow-btn { transition: none; }
  .bbc-tile:hover .bbc-tile-icon { transform: none; }
}
`;

// `href` + `precedence` let React 19 (Next 15) inject this once; on React 18
// it renders as a normal <style> tag.
function BbcStyles() {
  return (
    <style href="browse-by-category-styles" precedence="default">
      {BBC_CSS}
    </style>
  );
}

export default function BrowseByCategory() {
  const scrollerRef = useRef(null);
  const [edge, setEdge] = useState({ left: false, right: false });

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setEdge({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    const el = scrollerRef.current;
    el?.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges);
    return () => {
      el?.removeEventListener('scroll', updateEdges);
      window.removeEventListener('resize', updateEdges);
    };
  }, [updateEdges]);

  const scrollBy = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.8, 480);
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <section className="bbc-section" aria-label="Browse by category">
      <BbcStyles />

      <div className="bbc-header">
        <div>
          <h2 className="bbc-title">Browse by Category</h2>
          <p className="bbc-subtitle">Find exactly what you need, from fashion to home appliances</p>
        </div>

        <div className="bbc-header-actions">
          <div className="bbc-arrows">
            <button
              type="button"
              className="bbc-arrow-btn"
              onClick={() => scrollBy('left')}
              disabled={!edge.left}
              aria-label="Scroll categories left"
            >
              <ChevronLeft size={16} strokeWidth={2.5} />
            </button>
            <button
              type="button"
              className="bbc-arrow-btn"
              onClick={() => scrollBy('right')}
              disabled={!edge.right}
              aria-label="Scroll categories right"
            >
              <ChevronRight size={16} strokeWidth={2.5} />
            </button>
          </div>
          <Link href="/listings" className="bbc-see-all">
            See all
            <ArrowRight size={13} strokeWidth={2.5} />
          </Link>
        </div>
      </div>

      <div
        className={`bbc-strip-wrap${edge.left ? ' can-left' : ''}${edge.right ? ' can-right' : ''}`}
      >
        <div ref={scrollerRef} className="bbc-strip">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.key}
                href={`/categories/${encodeURIComponent(cat.key)}`}
                className="bbc-tile"
              >
                <span className="bbc-tile-icon" aria-hidden="true">
                  <Icon size={26} strokeWidth={2} />
                </span>
                <span className="bbc-tile-label">{cat.label}</span>
              </Link>
            );
          })}

          {/* "More" tile, like the mockup */}
          <Link href="/listings" className="bbc-tile">
            <span className="bbc-tile-icon" aria-hidden="true">
              <LayoutGrid size={26} strokeWidth={2} />
            </span>
            <span className="bbc-tile-label">More</span>
          </Link>
        </div>
      </div>
    </section>
  );
}