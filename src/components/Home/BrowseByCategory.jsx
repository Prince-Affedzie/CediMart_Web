// src/components/Home/BrowseByCategory.jsx
'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Shirt, Smartphone, Laptop, Gamepad2, BookOpen, Bed,
  Tv, Armchair, Dumbbell, Watch, UtensilsCrossed,
  Ticket, Bike, Wrench, Package, ArrowRight, GraduationCap,
  Camera, Palette, Hammer, Home, ChevronLeft, ChevronRight,
  Headphones, Flower2,
} from 'lucide-react';

// ─── Category list (keys unchanged, so /categories/[key] links keep working) ──
const CATEGORIES = [
  { key: 'fashion',                 label: 'Fashion',          icon: Shirt,           color: '#DC2626', tint: '#FEF2F2' },
  { key: 'phones and tablets',      label: 'Phones & Tablets', icon: Smartphone,      color: '#7C3AED', tint: '#F5F3FF' },
  { key: 'computers and laptops',   label: 'Computers',        icon: Laptop,          color: '#0891B2', tint: '#ECFEFF' },
  { key: 'electronics',             label: 'Electronics',      icon: Headphones,      color: '#2563EB', tint: '#EFF6FF' },
  { key: 'books-course-materials',  label: 'Books & Notes',    icon: BookOpen,        color: '#B45309', tint: '#FFFBEB' },
  { key: 'hostel-items',            label: 'Hostel Items',     icon: Bed,             color: '#0D9488', tint: '#F0FDFA' },
  { key: 'beauty and grooming',     label: 'Beauty',           icon: Flower2,         color: '#EC4899', tint: '#FDF2F8' },
  { key: 'gaming',                  label: 'Gaming',           icon: Gamepad2,        color: '#DB2777', tint: '#FDF2F8' },
  { key: 'appliances',              label: 'Appliances',       icon: Tv,              color: '#475569', tint: '#F1F5F9' },
  { key: 'furniture',               label: 'Furniture',        icon: Armchair,        color: '#92400E', tint: '#FEF3C7' },
  { key: 'food and drinks',         label: 'Food & Drinks',    icon: UtensilsCrossed, color: '#EA580C', tint: '#FFF7ED' },
  { key: 'accessories',             label: 'Accessories',      icon: Watch,           color: '#CA8A04', tint: '#FEFCE8' },
  { key: 'sports and fitness',      label: 'Sports',           icon: Dumbbell,        color: '#16A34A', tint: '#F0FDF4' },
  { key: 'services',                label: 'Services',         icon: Wrench,          color: '#0284C7', tint: '#F0F9FF' },
  { key: 'tutoring-education',      label: 'Tutoring',         icon: GraduationCap,   color: '#4F46E5', tint: '#EEF2FF' },
  { key: 'photography-media',       label: 'Photography',      icon: Camera,          color: '#0EA5E9', tint: '#F0F9FF' },
  { key: 'graphic-design-printing', label: 'Design & Print',   icon: Palette,         color: '#9333EA', tint: '#FAF5FF' },
  { key: 'repair-services',         label: 'Repairs',          icon: Hammer,          color: '#65A30D', tint: '#F7FEE7' },
  { key: 'events-catering',         label: 'Events',           icon: Ticket,          color: '#F59E0B', tint: '#FFFBEB' },
  { key: 'accommodation-housing',   label: 'Housing',          icon: Home,            color: '#0F766E', tint: '#F0FDFA' },
  { key: 'transport and logistics', label: 'Transport',        icon: Bike,            color: '#0369A1', tint: '#F0F9FF' },
  { key: 'other',                   label: 'Other',            icon: Package,         color: '#64748B', tint: '#F8FAFC' },
];

// ── Styles (kept in this file) ──────────────────────────────────────────────
const BBC_CSS = `
.bbc-section {
  --gutter: clamp(16px, 4vw, 80px);
  max-width: 1280px; margin: 0 auto; padding: 20px var(--gutter) 8px;
  font-family: var(--font-sans);
}

/* Header */
.bbc-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.bbc-title { margin: 0; font-size: clamp(17px, 2.2vw, 22px); font-weight: 800; letter-spacing: -.3px; color: #0F172A; }
.bbc-subtitle { margin: 2px 0 0; font-size: 12.5px; font-weight: 500; color: #64748B; }
.bbc-header-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }

.bbc-arrows { display: none; gap: 6px; }
.bbc-arrow-btn {
  width: 30px; height: 30px; display: grid; place-items: center; cursor: pointer;
  border-radius: 50%; border: 1px solid #E2E8F0; background: #fff; color: #475569;
  transition: border-color .15s ease, color .15s ease, opacity .15s ease;
}
.bbc-arrow-btn:hover:not(:disabled) { border-color: #0D9488; color: #0D9488; }
.bbc-arrow-btn:disabled { opacity: .35; cursor: default; }

.bbc-see-all {
  display: inline-flex; align-items: center; gap: 5px; white-space: nowrap;
  padding: 6px 12px; border-radius: 999px; background: #E6F6F4;
  font-size: 12px; font-weight: 700; color: #0F766E; text-decoration: none;
  transition: background .15s ease, color .15s ease;
}
.bbc-see-all:hover { background: #0D9488; color: #fff; }

/* One scrollable line, edge to edge */
.bbc-strip-wrap { position: relative; margin: 0 calc(-1 * var(--gutter)); }
.bbc-strip-wrap::before,
.bbc-strip-wrap::after {
  content: ''; position: absolute; top: 0; bottom: 6px; width: 28px; z-index: 1;
  pointer-events: none; opacity: 0; transition: opacity .15s ease;
}
.bbc-strip-wrap::before { left: 0;  background: linear-gradient(to right, var(--bbc-fade, #fff), transparent); }
.bbc-strip-wrap::after  { right: 0; background: linear-gradient(to left,  var(--bbc-fade, #fff), transparent); }
.bbc-strip-wrap.can-left::before  { opacity: 1; }
.bbc-strip-wrap.can-right::after  { opacity: 1; }

.bbc-strip {
  display: flex; flex-wrap: nowrap; gap: 8px;
  padding: 2px var(--gutter) 8px; overflow-x: auto; overflow-y: hidden;
  scroll-behavior: smooth; scroll-snap-type: x proximity; scroll-padding-left: var(--gutter);
  scrollbar-width: none; -ms-overflow-style: none;
  -webkit-overflow-scrolling: touch; overscroll-behavior-x: contain;
}
.bbc-strip::-webkit-scrollbar { display: none; }

/* Chip */
.bbc-tile {
  flex: 0 0 auto; display: inline-flex; align-items: center; gap: 8px;
  height: 40px; padding: 0 14px 0 6px; border-radius: 999px;
  background: #fff; border: 1px solid #E2E8F0; color: #0F172A; text-decoration: none;
  scroll-snap-align: start;
  transition: transform .15s ease, border-color .15s ease, box-shadow .15s ease;
}
.bbc-tile-icon {
  width: 28px; height: 28px; display: grid; place-items: center; flex-shrink: 0;
  border-radius: 50%; background: var(--cat-tint); color: var(--cat-color);
  transition: background .15s ease, color .15s ease;
}
.bbc-tile-label { font-size: 12.5px; font-weight: 600; line-height: 1; white-space: nowrap; }

@media (hover: hover) {
  .bbc-tile:hover {
    transform: translateY(-1px); border-color: var(--cat-color);
    box-shadow: 0 6px 14px -6px rgba(15,23,42,.18);
  }
  .bbc-tile:hover .bbc-tile-icon { background: var(--cat-color); color: #fff; }
  .bbc-arrows { display: flex; }
}
.bbc-tile:active { transform: scale(.97); }
.bbc-tile:focus-visible,
.bbc-see-all:focus-visible,
.bbc-arrow-btn:focus-visible { outline: 2px solid #0D9488; outline-offset: 2px; }

@media (max-width: 640px) {
  .bbc-section { padding-top: 14px; }
  .bbc-subtitle { display: none; }
  .bbc-tile { height: 36px; gap: 6px; padding-right: 12px; }
  .bbc-tile-icon { width: 24px; height: 24px; }
  .bbc-tile-icon svg { width: 14px; height: 14px; }
  .bbc-tile-label { font-size: 12px; }
}

@media (prefers-reduced-motion: reduce) {
  .bbc-strip { scroll-behavior: auto; }
  .bbc-tile, .bbc-tile-icon, .bbc-see-all, .bbc-arrow-btn { transition: none; }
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
                style={{ '--cat-color': cat.color, '--cat-tint': cat.tint }}
              >
                <span className="bbc-tile-icon" aria-hidden="true">
                  <Icon size={15} strokeWidth={2.2} />
                </span>
                <span className="bbc-tile-label">{cat.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}