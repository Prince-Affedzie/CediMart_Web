// src/components/Home/ProductGrid.jsx
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { getProductsByCategory, getProductsByTag } from '@/apis/productApi';
import ProductCard from './ProductCard';
import './ProductGrid.css';

const DEFAULT_COLS = 5; // desktop default until the grid is measured

function extract(res) {
  const d = res?.data;
  const data = d?.data?.products || d?.data?.data || d?.products || d?.data || d || [];
  return Array.isArray(data) ? data : [];
}

// Largest number of items (<= count) that fills every row completely.
// If there are fewer items than columns we can't fill a row, so show them all.
function fillRows(count, cols) {
  if (cols < 1 || count < cols) return count;
  return count - (count % cols);
}

export default function ProductGrid({
  title, subtitle, tag, category, limit = 10, seeAllHref,
}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cols, setCols] = useState(DEFAULT_COLS);
  const gridRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const p = tag
      ? getProductsByTag(tag, { limit, sort: 'newest' })
      : getProductsByCategory(category, { limit, sort: 'newest' });
    p
      .then((res) => { if (!cancelled) setItems(extract(res).slice(0, limit)); })
      .catch(() => { if (!cancelled) setItems([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [tag, category, limit]);

  const hasGrid = loading || items.length > 0;

  // Read the real column count from the CSS grid so JS always matches the
  // breakpoints in ProductGrid.css (no duplicated media queries).
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return undefined;
    const measure = () => {
      const n = getComputedStyle(el).gridTemplateColumns.split(' ').filter(Boolean).length;
      if (n > 0) setCols(n);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [hasGrid]);

  if (!hasGrid) return null;

  const visible = items.slice(0, fillRows(items.length, cols));

  // Skeletons mirror the final layout: whole rows only.
  const skeletonCount = limit >= cols ? Math.floor(limit / cols) * cols : limit;

  return (
    <section className="pg-section" aria-label={title}>
      <div className="pg-head">
        <div className="pg-head-text">
          <h2 className="pg-title">{title}</h2>
          {subtitle && <p className="pg-sub">{subtitle}</p>}
        </div>
        {seeAllHref && (
          <Link href={seeAllHref} className="pg-link">
            See all
            <span className="pg-link-icon" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </Link>
        )}
      </div>

      <div className="pg-body">
        <div
          ref={gridRef}
          className={loading ? 'pg-grid' : 'pg-grid pg-grid--loaded'}
          aria-busy={loading}
        >
          {loading
            ? Array.from({ length: skeletonCount }).map((_, i) => (
                <ProductCard key={i} skeleton />
              ))
            : visible.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </div>
    </section>
  );
}