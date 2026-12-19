'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ChevronLeft, RefreshCw, AlertCircle, Star, Zap, TrendingUp,
  Tag as TagIcon, Sparkles, Heart, Grid3x3,
} from 'lucide-react';
import { getProductsByTag } from '@/apis/productApi';
import ProductCard from '@/components/Home/ProductCard';
import './tag.css';

// ─────────────────────────────────────────────────────────────────────────────
// TAG CONFIG — brand colours per tag (c1 → c2 drives the hero gradient)
// ─────────────────────────────────────────────────────────────────────────────
const TAG_CONFIG = {
  'featured':         { label: 'Featured',          icon: Star,       accent: '#D97706', bgTint: 'rgba(217,119,6,.1)',   c1: '#EA580C', c2: '#F97316' },
  'urgent-sale':      { label: 'Urgent Sales',      icon: Zap,        accent: '#DC2626', bgTint: 'rgba(220,38,38,.08)',  c1: '#991B1B', c2: '#DC2626' },
  'popular':          { label: 'Popular',           icon: TrendingUp, accent: '#7E22CE', bgTint: 'rgba(126,34,206,.08)', c1: '#581C87', c2: '#7E22CE' },
  'discounted':       { label: 'Discounted',        icon: TagIcon,    accent: '#0D9488', bgTint: 'rgba(13,148,136,.08)', c1: '#0F766E', c2: '#0D9488' },
  'new-arrival':      { label: 'New Arrivals',      icon: Sparkles,   accent: '#0284C7', bgTint: 'rgba(2,132,199,.08)',  c1: '#0369A1', c2: '#0284C7' },
  'student-favorite': { label: 'Student Favorites', icon: Heart,      accent: '#BE185D', bgTint: 'rgba(190,24,93,.08)',  c1: '#9D174D', c2: '#BE185D' },
};

function defaultTagConfig(tag) {
  return {
    label: tag,
    icon: TagIcon,
    accent: '#0D9488',
    bgTint: 'rgba(13,148,136,.08)',
    c1: '#0F766E',
    c2: '#0D9488',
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
    <div className="tg-empty" style={{ '--c2': cfg.c2, '--bg-tint': cfg.bgTint }}>
      <div className="tg-empty-icon">
        <Icon size={34} strokeWidth={1.8} color={cfg.accent} />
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
      <div className="tg-hero" style={{ '--c1': '#0F766E', '--c2': '#0D9488' }}>
        <div className="tg-hero-top">
          <div className="tg-sk-line" style={{ width: 40, height: 40, borderRadius: 999 }} />
          <div className="tg-sk-line" style={{ width: 40, height: 40, borderRadius: 999 }} />
        </div>
        <div className="tg-hero-body">
          <div className="tg-hero-emoji" />
          <div>
            <div className="tg-sk-line" style={{ width: 150, height: 24 }} />
            <div className="tg-sk-line" style={{ width: 80, height: 13, marginTop: 10 }} />
          </div>
        </div>
        <div className="tg-hero-curve" />
      </div>
      <div className="tg-body">
        <div className="tg-grid">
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

  const cfg = TAG_CONFIG[tag] || defaultTagConfig(tag);
  const Icon = cfg.icon;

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

  return (
    <div className="tg-page">
      

      <div className="tg-body">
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
          <EmptyState cfg={cfg} />
        ) : (
          <div className="tg-grid">
            {products.map((p, i) => <ProductCard key={p._id || i} product={p} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}