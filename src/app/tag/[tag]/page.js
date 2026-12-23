'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, ArrowUp, RefreshCw, AlertCircle, Star, Zap,
  TrendingUp, Tag as TagIcon, Sparkles, Heart, Grid3x3,
} from 'lucide-react';
import { getProductsByTag } from '@/apis/productApi';
import { SORT_OPTIONS } from '@/constants/listings/options';
import ProductCard from '@/components/Home/ProductCard';
import './tag.css';

// ─────────────────────────────────────────────────────────────────────────────
// TAG CONFIG: label, icon and a short line for the banner
// ─────────────────────────────────────────────────────────────────────────────
const TAG_CONFIG = {
  'featured':         { label: 'Featured',          icon: Star,       blurb: 'Hand-picked listings from sellers you can trust.' },
  'urgent-sale':      { label: 'Urgent Sales',      icon: Zap,        blurb: 'Sellers who need to move fast, at prices to match.' },
  'popular':          { label: 'Popular',           icon: TrendingUp, blurb: 'What everyone on CediMart is looking at right now.' },
  'discounted':       { label: 'Discounted',        icon: TagIcon,    blurb: 'Real price drops on items you will actually want.' },
  'new-arrival':      { label: 'New Arrivals',      icon: Sparkles,   blurb: 'Fresh listings, added by sellers this week.' },
  'student-favorite': { label: 'Student Favorites', icon: Heart,      banner: null, blurb: 'The things students keep coming back for.' },
};

const TAG_KEYS = Object.keys(TAG_CONFIG);

function defaultTagConfig(tag) {
  return {
    label: tag,
    icon: TagIcon,
    blurb: 'Browse every listing with this tag, from sellers across Ghana.',
  };
}

function extractProducts(res) {
  const d = res?.data;
  const data = d?.data?.products || d?.data?.data || d?.products || d?.data || d || [];
  return Array.isArray(data) ? data : [];
}

// ─────────────────────────────────────────────────────────────────────────────
// EMPTY STATE
// ─────────────────────────────────────────────────────────────────────────────
function EmptyState({ cfg }) {
  const Icon = cfg.icon;
  return (
    <div className="tg-empty">
      <div className="tg-empty-icon">
        <Icon size={34} strokeWidth={1.8} />
      </div>
      <h2 className="tg-empty-title">No {cfg.label} listings</h2>
      <p className="tg-empty-sub">There are no products with this tag right now. Check back soon!</p>
      <Link href="/listings" className="tg-empty-btn">
        <Grid3x3 size={16} strokeWidth={2.2} />
        Browse all listings
      </Link>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SKELETONS
// ─────────────────────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="tg-sk-card" aria-hidden="true">
      <div className="tg-sk-img" />
      <div className="tg-sk-body">
        <div className="tg-sk-line" style={{ width: '90%' }} />
        <div className="tg-sk-line" style={{ width: '60%' }} />
        <div className="tg-sk-line" style={{ width: '40%', marginTop: 4 }} />
      </div>
    </div>
  );
}

function TagPageSkeleton() {
  return (
    <div className="tg-page">
      <div className="tg-container">
        <div className="tg-head">
          <div className="tg-head-row">
            <div className="tg-icon-btn tg-sk" />
            <div className="tg-head-text">
              <div className="tg-sk" style={{ width: 200, height: 28 }} />
              <div className="tg-sk" style={{ width: 120, height: 14, marginTop: 8 }} />
            </div>
          </div>
        </div>
        <div className="tg-grid" style={{ marginTop: 24 }}>
          {Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────────────────────────
export default function TagProductsPage() {
  return (
    <Suspense fallback={<TagPageSkeleton />}>
      <TagProductsPageInner />
    </Suspense>
  );
}

function TagProductsPageInner() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tag = decodeURIComponent(params?.tag || '');
  const sort = searchParams.get('sort') || 'newest';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showTop, setShowTop] = useState(false);

  const cfg = TAG_CONFIG[tag] || defaultTagConfig(tag);
  const Icon = cfg.icon;

  // Back-to-top button
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getProductsByTag(tag, { limit: 60, sort });
      setProducts(extractProducts(res));
    } catch (err) {
      setError(err?.response?.data?.message || 'Something went wrong loading these listings.');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [tag, sort]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const scrollToGrid = () => {
    const anchor = document.getElementById('tag-grid-anchor');
    if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSortPick = (next) => {
    if (next === sort) return;
    const qs = next && next !== 'newest' ? `?sort=${encodeURIComponent(next)}` : '';
    router.replace(`/tag/${encodeURIComponent(tag)}${qs}`, { scroll: false });
  };

  return (
    <div className="tg-page">
      <div className="tg-container">
        {/* ── Header: back, title, count, refresh ── */}
        <header className="tg-head">
          <div className="tg-head-row">
            <button
              type="button"
              className="tg-icon-btn"
              onClick={() => router.back()}
              aria-label="Go back"
            >
              <ArrowLeft size={20} strokeWidth={2.2} />
            </button>

            <div className="tg-head-text">
              <h1 className="tg-title">{cfg.label}</h1>
              <p className="tg-sub">
                {loading
                  ? 'Loading listings…'
                  : `${products.length} listing${products.length !== 1 ? 's' : ''} available`}
              </p>
            </div>

            <button
              type="button"
              className="tg-icon-btn"
              onClick={fetchProducts}
              aria-label="Refresh listings"
              disabled={loading}
            >
              <RefreshCw
                size={17}
                strokeWidth={2.2}
                style={loading ? { animation: 'tgSpin .8s linear infinite' } : undefined}
              />
            </button>
          </div>
        </header>

        {/* ── Promo banner ── */}
        <section className="tg-banner" aria-label={`${cfg.label} collection`}>
          <Icon className="tg-banner-decor" size={220} strokeWidth={0.7} />
          <div className="tg-banner-copy">
            <h2 className="tg-banner-title">
              Explore <span>{cfg.label}</span>
            </h2>
            <p className="tg-banner-text">{cfg.blurb}</p>
            <button type="button" className="tg-banner-btn" onClick={scrollToGrid}>
              Shop the Collection <ArrowRight size={16} strokeWidth={2.4} />
            </button>
          </div>
        </section>

        {/* ── Collection tiles ── */}
        <section className="tg-tiles-wrap" aria-label="Collections">
          <div className="tg-tiles">
            {TAG_KEYS.map((key) => {
              const t = TAG_CONFIG[key];
              const TileIcon = t.icon;
              const isActive = key === tag;
              return (
                <Link
                  key={key}
                  href={`/tag/${encodeURIComponent(key)}`}
                  className={`tg-tile ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="tg-tile-icon"><TileIcon size={26} strokeWidth={2} /></span>
                  <span className="tg-tile-label">{t.label}</span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ── Sort pills ── */}
        <div className="tg-filterbar">
          <div className="tg-pills" role="group" aria-label="Sort listings">
            {SORT_OPTIONS.map((o) => (
              <button
                type="button"
                key={o.value}
                className={`tg-pill ${sort === o.value ? 'active' : ''}`}
                onClick={() => handleSortPick(o.value)}
                aria-pressed={sort === o.value}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Results ── */}
        <main className="tg-body">
          <div id="tag-grid-anchor" className="tg-result-meta">
            <h2 className="tg-result-title">{cfg.label}</h2>
            <span className="tg-result-count">
              {loading ? '—' : `${products.length} item${products.length !== 1 ? 's' : ''}`}
            </span>
          </div>

          {error && (
            <div className="tg-error-banner" role="alert">
              <AlertCircle size={16} strokeWidth={2.2} />
              <span>{error}</span>
              <button type="button" className="tg-retry-btn" onClick={fetchProducts}>Retry</button>
            </div>
          )}

          {loading ? (
            <div className="tg-grid" aria-busy="true">
              {Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : products.length === 0 ? (
            !error && <EmptyState cfg={cfg} />
          ) : (
            <div className="tg-grid">
              {products.map((p, i) => <ProductCard key={p._id || i} product={p} index={i} />)}
            </div>
          )}
        </main>
      </div>

      {/* Back to top */}
      <button
        type="button"
        className={`tg-top-btn ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={20} strokeWidth={2.4} />
      </button>
    </div>
  );
}