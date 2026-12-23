// src/app/categories/[category]/page.js
'use client';

import { Suspense, useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  Search, ChevronRight, ChevronDown, X, MapPin, Package,
  ArrowLeft, ArrowRight, ArrowUp, LayoutGrid, Tag as TagIcon,
} from 'lucide-react';
import { getProductsByCategory } from '@/apis/productApi';

import { CATEGORIES } from '@/constants/listings/categories';
import { SUBCATEGORIES } from '@/constants/listings/subcategories';
import { SORT_OPTIONS, CAMPUS_OPTIONS } from '@/constants/listings/options';

import ProductCard from '@/components/Home/ProductCard';
import SkeletonCard from '@/components/Listings/SkeletonCard';
import Pagination from '@/components/Listings/Pagination';

import './category.css';

const PAGE_LIMIT = 20;

// Subcategory icon: supports a lucide component, an emoji string, or a fallback.
function TileIcon({ icon, Fallback }) {
  if (typeof icon === 'string' && icon) {
    return <span className="cat-tile-emoji" aria-hidden="true">{icon}</span>;
  }
  const Icon = icon || Fallback;
  return <Icon size={26} strokeWidth={2} />;
}

// ─── Loading fallback for the Suspense boundary ────────────────────────────
function CategoryPageSkeleton() {
  return (
    <div className="cat-page">
      <div className="cat-container">
        <div className="cat-head">
          <div className="cat-head-row">
            <div className="cat-back cat-sk" />
            <div className="cat-head-text">
              <div className="cat-sk" style={{ width: 200, height: 28 }} />
              <div className="cat-sk" style={{ width: 140, height: 14, marginTop: 8 }} />
            </div>
          </div>
        </div>
        <div className="cat-grid" style={{ marginTop: 24 }}>
          {[...Array(12)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    </div>
  );
}

export default function CategoryPage() {
  return (
    <Suspense fallback={<CategoryPageSkeleton />}>
      <CategoryPageContent />
    </Suspense>
  );
}

function CategoryPageContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Decode URL-encoded category (e.g. "computers%20and%20laptops")
  const category = decodeURIComponent(params.category || '');

  const catObj = CATEGORIES.find((c) => c.key === category);
  const CatIcon = catObj?.icon;
  const subcategories = SUBCATEGORIES[category] || [];

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [activeSub, setActiveSub] = useState(searchParams.get('sub') || '');
  const [campus, setCampus] = useState(searchParams.get('campus') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [page, setPage] = useState(parseInt(searchParams.get('page')) || 1);
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '');
  const [showTop, setShowTop] = useState(false);

  // ── Back-to-top button ────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Sync filters to URL ───────────────────────────────────────────────
  const syncURL = useCallback((overrides = {}) => {
    const next = {
      sub: activeSub,
      campus,
      sort,
      page: page.toString(),
      q: search,
      ...overrides,
    };
    const qs = new URLSearchParams();
    if (next.sub) qs.set('sub', next.sub);
    if (next.campus) qs.set('campus', next.campus);
    if (next.sort && next.sort !== 'newest') qs.set('sort', next.sort);
    if (next.page && next.page !== '1') qs.set('page', next.page);
    if (next.q) qs.set('q', next.q);
    const url = `/categories/${encodeURIComponent(category)}${qs.toString() ? `?${qs}` : ''}`;
    router.replace(url, { scroll: false });
  }, [activeSub, campus, sort, page, search, category, router]);

  // ── Fetch products ────────────────────────────────────────────────────
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const apiParams = { page, limit: PAGE_LIMIT, sort };
      if (activeSub) apiParams.subcategory = activeSub;
      if (campus) apiParams.campus = campus;
      if (search) apiParams.search = search;

      const res = await getProductsByCategory(category, apiParams);
      const data = res?.data?.data || res?.data?.products || res?.data || [];
      const pgData = res?.data?.pagination || {};
      const tot = res?.data?.total ?? (Array.isArray(data) ? data.length : 0);

      setProducts(Array.isArray(data) ? data : []);
      setTotalPages(pgData.totalPages ?? Math.ceil(tot / PAGE_LIMIT) ?? 1);
      setTotal(tot);
    } catch (err) {
      console.error('Failed to fetch category products:', err);
      setProducts([]);
      setTotal(0);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [category, activeSub, campus, sort, page, search]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  // ── Handlers ──────────────────────────────────────────────────────────
  const scrollToGrid = () => {
    const anchor = document.getElementById('category-grid-anchor');
    if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const next = searchInput.trim();
    setSearch(next);
    setPage(1);
    syncURL({ q: next, page: '1' });
  };

  const handleSubChange = (sub) => {
    const next = activeSub === sub ? '' : sub;
    setActiveSub(next);
    setPage(1);
    syncURL({ sub: next, page: '1' });
  };

  const handleCampusChange = (e) => {
    const next = e.target.value;
    setCampus(next);
    setPage(1);
    syncURL({ campus: next, page: '1' });
  };

  const handleSortPick = (next) => {
    if (next === sort) return;
    setSort(next);
    setPage(1);
    syncURL({ sort: next, page: '1' });
  };

  const handlePageChange = (next) => {
    setPage(next);
    syncURL({ page: next.toString() });
    scrollToGrid();
  };

  const clearSearch = () => {
    setSearch('');
    setSearchInput('');
    setPage(1);
    syncURL({ q: '', page: '1' });
  };

  const clearAllFilters = () => {
    setActiveSub('');
    setCampus('');
    setSearch('');
    setSearchInput('');
    setSort('newest');
    setPage(1);
    syncURL({ sub: '', campus: '', q: '', sort: 'newest', page: '1' });
  };

  // ── Computed ──────────────────────────────────────────────────────────
  const activeSubObj = useMemo(() => {
    if (!activeSub) return null;
    return subcategories.find((s) => (s.id || s.key) === activeSub);
  }, [activeSub, subcategories]);

  const activeCampusLabel = CAMPUS_OPTIONS.find((c) => c.value === campus)?.label;
  const hasFilters = !!(activeSub || campus || search);
  const showBanner = !hasFilters && page === 1;
  const label = catObj?.label || category;

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Listings', href: '/listings' },
    { label },
    ...(activeSubObj ? [{ label: activeSubObj.label }] : []),
  ];

  return (
    <div className="cat-page">
      <div className="cat-container">
        {/* ── Header: back, title, subtitle, search ── */}
        <header className="cat-head">
          <nav className="cat-breadcrumb" aria-label="Breadcrumb">
            {crumbs.map((crumb, i) => (
              <span key={i} className="cat-breadcrumb-item">
                {i > 0 && <ChevronRight size={12} className="cat-breadcrumb-sep" />}
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span className="cat-breadcrumb-cur">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>

          <div className="cat-head-row">
            <button
              type="button"
              className="cat-back"
              onClick={() => router.back()}
              aria-label="Go back"
            >
              <ArrowLeft size={20} strokeWidth={2.2} />
            </button>

            <div className="cat-head-text">
              <h1 className="cat-title">{label}</h1>
              <p className="cat-sub">
                {loading
                  ? 'Loading listings…'
                  : `${total.toLocaleString()} listing${total !== 1 ? 's' : ''} available${
                      campus ? ` in ${activeCampusLabel}` : ''
                    }`}
              </p>
            </div>

            <form className="cat-search-form" onSubmit={handleSearch}>
              <span className="cat-search-icon-wrap">
                <Search size={16} strokeWidth={2} />
              </span>
              <input
                className="cat-search-input"
                placeholder={`Search in ${label}…`}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label={`Search in ${label}`}
              />
              {searchInput && (
                <button
                  type="button"
                  className="cat-search-clear"
                  onClick={() => { setSearchInput(''); if (search) clearSearch(); }}
                  aria-label="Clear search"
                >
                  <X size={14} strokeWidth={2.5} />
                </button>
              )}
              <button type="submit" className="cat-search-btn">Search</button>
            </form>
          </div>
        </header>

        {/* ── Promo banner ── */}
        {showBanner && (
          <section className="cat-banner" aria-label={`${label} promotion`}>
            {CatIcon && <CatIcon className="cat-banner-decor" size={220} strokeWidth={0.7} />}
            <div className="cat-banner-copy">
              <h2 className="cat-banner-title">
                Great deals on <span>{label}</span>
              </h2>
              <p className="cat-banner-text">
                Trusted sellers, secure escrow payments and delivery across Ghana.
              </p>
              <button type="button" className="cat-banner-btn" onClick={scrollToGrid}>
                Shop the Collection <ArrowRight size={16} strokeWidth={2.4} />
              </button>
            </div>
          </section>
        )}

        {/* ── Subcategory tiles ── */}
        {subcategories.length > 0 && (
          <section className="cat-tiles-wrap" aria-label="Subcategories">
            <div className="cat-tiles">
              <button
                type="button"
                className={`cat-tile ${!activeSub ? 'active' : ''}`}
                onClick={() => handleSubChange('')}
                aria-pressed={!activeSub}
              >
                <span className="cat-tile-icon"><LayoutGrid size={26} strokeWidth={2} /></span>
                <span className="cat-tile-label">All</span>
              </button>
              {subcategories.map((sub) => {
                const key = sub.id || sub.key;
                const isActive = activeSub === key;
                return (
                  <button
                    type="button"
                    key={key}
                    className={`cat-tile ${isActive ? 'active' : ''}`}
                    onClick={() => handleSubChange(key)}
                    aria-pressed={isActive}
                  >
                    <span className="cat-tile-icon">
                      <TileIcon icon={sub.icon} Fallback={CatIcon || TagIcon} />
                    </span>
                    <span className="cat-tile-label">{sub.label}</span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* ── Sort pills + campus filter ── */}
        <div className="cat-filterbar">
          <div className="cat-pills" role="group" aria-label="Sort listings">
            {SORT_OPTIONS.map((o) => (
              <button
                type="button"
                key={o.value}
                className={`cat-pill ${sort === o.value ? 'active' : ''}`}
                onClick={() => handleSortPick(o.value)}
                aria-pressed={sort === o.value}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="cat-select-wrap">
            <span className="cat-select-icon"><MapPin size={14} strokeWidth={2} /></span>
            <select
              className="cat-select"
              value={campus}
              onChange={handleCampusChange}
              aria-label="Filter by campus"
            >
              {CAMPUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <span className="cat-select-chevron"><ChevronDown size={14} strokeWidth={2} /></span>
          </div>
        </div>

        {/* ── Active filters ── */}
        {hasFilters && (
          <div className="cat-active-filters">
            {activeSubObj && (
              <span className="cat-filter-pill">
                {activeSubObj.label}
                <button
                  className="cat-filter-pill-x"
                  onClick={() => handleSubChange(activeSub)}
                  aria-label="Remove subcategory filter"
                >
                  <X size={13} strokeWidth={2.5} />
                </button>
              </span>
            )}
            {campus && (
              <span className="cat-filter-pill">
                <MapPin size={11} strokeWidth={2} /> {activeCampusLabel}
                <button
                  className="cat-filter-pill-x"
                  onClick={() => { setCampus(''); setPage(1); syncURL({ campus: '', page: '1' }); }}
                  aria-label="Remove campus filter"
                >
                  <X size={13} strokeWidth={2.5} />
                </button>
              </span>
            )}
            {search && (
              <span className="cat-filter-pill">
                <Search size={11} strokeWidth={2} /> “{search}”
                <button
                  className="cat-filter-pill-x"
                  onClick={clearSearch}
                  aria-label="Clear search"
                >
                  <X size={13} strokeWidth={2.5} />
                </button>
              </span>
            )}
            <button className="cat-clear-all" onClick={clearAllFilters}>
              Clear all
            </button>
          </div>
        )}

        {/* ── Results ── */}
        <main className="cat-main">
          <div id="category-grid-anchor" className="cat-result-meta">
            <h2 className="cat-result-title">
              {activeSubObj ? activeSubObj.label : label}
            </h2>
            <span className="cat-result-count">
              {loading ? '—' : `${total.toLocaleString()} item${total !== 1 ? 's' : ''}`}
            </span>
          </div>

          {loading ? (
            <div className="cat-grid">
              {[...Array(12)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="cat-empty">
              <div className="cat-empty-icon">
                <Package size={44} strokeWidth={1.5} />
              </div>
              <h3>No listings found</h3>
              <p>Try a different subcategory, campus, or search term.</p>
              {hasFilters && (
                <button className="cat-empty-reset" onClick={clearAllFilters}>
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="cat-grid">
              {products.map((p, i) => <ProductCard key={p._id || i} product={p} index={i} />)}
            </div>
          )}

          <Pagination page={page} totalPages={loading ? 1 : totalPages} onPageChange={handlePageChange} />
        </main>
      </div>

      {/* Back to top */}
      <button
        type="button"
        className={`cat-top-btn ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={20} strokeWidth={2.4} />
      </button>
    </div>
  );
}