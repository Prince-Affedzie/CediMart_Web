// src/components/Home/VendorSpotlight.jsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getVendors } from '@/apis/vendorApi';

// ── Styles (kept in this file) ──────────────────────────────────────────────
const SPOTLIGHT_CSS = `
.home-section.vendor-spotlight { overflow: hidden; padding: 22px; font-family: inherit; }

.vendor-spotlight-head {
  display: flex; align-items: flex-end; justify-content: space-between;
  gap: 16px; margin-bottom: 20px;
}
.vendor-spotlight-heading { min-width: 0; }
.vendor-spotlight-eyebrow {
  display: inline-flex; align-items: center; gap: 7px; margin-bottom: 8px;
  font-size: 12px; font-weight: 600; color: #7D8797;
}
.vendor-live-dot {
  width: 7px; height: 7px; border-radius: 50%; background: #7D8797;
  box-shadow: 0 0 0 3px rgba(125,135,151,.18);
}
.vendor-spotlight-head .home-section-title { margin: 0; font-size: 21px; color: #0F2347; }
.vendor-spotlight-head .home-section-sub { margin: 5px 0 0; font-size: 13px; color: #7D8797; }

.vendor-see-all {
  flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px;
  padding: 7px 14px; border-radius: 999px; background: #0F2347;
  font-size: 12.5px; font-weight: 700; color: #fff; text-decoration: none;
  transition: background .2s ease, gap .2s ease;
}
.vendor-see-all:hover { background: #1B3566; gap: 10px; }

/* Track */
.vendor-spotlight-track {
  display: flex; gap: 14px; overflow-x: auto; overflow-y: hidden;
  padding: 4px 2px 14px; scroll-padding-left: 2px;
  scrollbar-width: none; scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch;
}
.vendor-spotlight-track::-webkit-scrollbar { display: none; }

/* Card */
.vendor-card {
  flex: 0 0 152px; min-width: 0; display: flex; flex-direction: column;
  align-items: center; text-align: center; text-decoration: none; color: inherit;
  background: #FDF6EC; border: 1px solid #EADFCC; border-radius: 16px;
  padding: 18px 12px 12px; scroll-snap-align: start;
  transition: transform .2s ease, border-color .2s ease, background .2s ease, box-shadow .2s ease;
}
@media (hover: hover) {
  .vendor-card:hover {
    transform: translateY(-3px); background: #fff;
    border-color: rgba(234,88,12,.4); box-shadow: 0 10px 24px rgba(15,35,71,.1);
  }
  .vendor-card:hover {
  transform: translateY(-3px); background: #fff;
  border-color: rgba(15,35,71,.25); box-shadow: 0 10px 24px rgba(15,35,71,.1);
}
.vendor-card:hover .vendor-card-action { background: #0F2347; color: #fff; }
}
.vendor-card:focus-visible,
.vendor-see-all:focus-visible { outline: 2px solid #0F2347; outline-offset: 3px; }

/* Avatar */
.vendor-card-avatar-wrap {
  position: relative; width: 76px; height: 76px; padding: 3px; flex-shrink: 0;
  border-radius: 50%; margin-bottom: 12px;
  background: #EADFCC;
}
.vendor-card-avatar {
  width: 100%; height: 100%; display: block; object-fit: cover;
  border-radius: 50%; border: 3px solid #fff; background: #F5EBDC;
}
.vendor-card-initial {
  display: flex; align-items: center; justify-content: center;
  color: #0F2347; background: #F5EBDC; font-size: 28px; font-weight: 800;
}
.vendor-verified {
  position: absolute; right: -2px; bottom: 1px; width: 24px; height: 24px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%; background: #16A34A; color: #fff;
  border: 3px solid #FDF6EC; transition: border-color .2s ease;
}

/* Details */
.vendor-card-details {
  width: 100%; min-width: 0; display: flex; flex-direction: column;
  gap: 4px; margin-bottom: 12px; flex: 1;
}
.vendor-card-name {
  font-size: 13px; font-weight: 700; color: #0F2347; line-height: 1.35;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden; overflow-wrap: anywhere; min-height: calc(1.35em * 2);
}
.vendor-card-type { font-size: 11.5px; color: #7D8797; font-weight: 500; }
.vendor-card-type.is-verified { color: #15803D; font-weight: 600; }

/* Action */
.vendor-card-action {
  width: 100%; display: flex; align-items: center; justify-content: center; gap: 5px;
  padding: 9px 6px; border-radius: 999px; background: #F5EBDC; color: #0F2347;
  font-size: 11.5px; font-weight: 700; transition: background .2s ease, color .2s ease;
}

/* Skeleton */
.vendor-card-skeleton { pointer-events: none; }
.skeleton-shimmer {
  background: linear-gradient(90deg, #F5EBDC 25%, #FBF5EA 50%, #F5EBDC 75%);
  background-size: 200% 100%; animation: vendorShimmer 1.5s ease-in-out infinite;
}
.vendor-card-skeleton .vendor-card-avatar-wrap { background: transparent; padding: 0; }
.vendor-card-skeleton .vendor-card-avatar { border: none; }
.vendor-card-line { width: 85%; height: 11px; border-radius: 6px; margin: 3px auto; }
.vendor-card-line.short { width: 55%; height: 9px; margin-bottom: 14px; }
.vendor-card-button { width: 100%; height: 33px; border-radius: 999px; }

@keyframes vendorShimmer {
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}

@media (max-width: 640px) {
  .home-section.vendor-spotlight { padding: 16px 12px; }
  .vendor-spotlight-head { margin-bottom: 14px; gap: 8px; }
  .vendor-spotlight-head .home-section-title { font-size: 18px; }
  .vendor-spotlight-head .home-section-sub { font-size: 12px; line-height: 1.5; }
  .vendor-see-all { padding: 6px 12px; font-size: 11.5px; }
  .vendor-spotlight-track { gap: 10px; margin-right: -12px; padding-right: 12px; }
  .vendor-card { flex-basis: 136px; padding: 14px 10px 10px; border-radius: 14px; }
  .vendor-card-avatar-wrap { width: 68px; height: 68px; }
  .vendor-card-name { font-size: 12.5px; }
}

@media (prefers-reduced-motion: reduce) {
  .vendor-card, .vendor-card-action, .vendor-see-all, .vendor-verified { transition: none; }
  .skeleton-shimmer { animation: none; }
}
`;

// `href` + `precedence` let React 19 (Next 15) inject this once; on React 18
// it renders as a normal <style> tag.
function SpotlightStyles() {
  return (
    <style href="vendor-spotlight-styles" precedence="default">
      {SPOTLIGHT_CSS}
    </style>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function VendorAvatar({ src, name }) {
  const [failed, setFailed] = useState(false);
  const usable = src && /^https?:/i.test(src) && !failed;

  return usable ? (
    <img
      src={src}
      alt={`${name} store`}
      className="vendor-card-avatar"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  ) : (
    <div className="vendor-card-avatar vendor-card-initial" aria-hidden="true">
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

export default function VendorSpotlight({
  title = 'Shop from our sellers',
  subtitle = 'Explore stores and businesses on CediMart',
  limit = 6,
}) {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    getVendors({ page: 1, limit })
      .then((res) => {
        if (cancelled) return;
        const list = res?.data?.data || [];
        setVendors(list.slice(0, limit));
      })
      .catch(() => {
        if (!cancelled) setVendors([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [limit]);

  if (!loading && vendors.length === 0) return null;

  return (
    <section className="home-section vendor-spotlight" aria-label={title}>
      <SpotlightStyles />

      <div className="vendor-spotlight-head">
        <div className="vendor-spotlight-heading">
          <span className="vendor-spotlight-eyebrow">
            <span className="vendor-live-dot" />
            The CediMart community
          </span>
          <h2 className="home-section-title">{title}</h2>
          {subtitle && <p className="home-section-sub">{subtitle}</p>}
        </div>

        <Link href="/vendors" className="vendor-see-all">
          View all sellers <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="vendor-spotlight-track" aria-busy={loading}>
        {loading
          ? Array.from({ length: limit }).map((_, i) => (
              <div key={i} className="vendor-card vendor-card-skeleton" aria-hidden="true">
                <div className="vendor-card-avatar-wrap">
                  <div className="vendor-card-avatar skeleton-shimmer" />
                </div>
                <div className="vendor-card-details">
                  <div className="vendor-card-line skeleton-shimmer" />
                  <div className="vendor-card-line short skeleton-shimmer" />
                </div>
                <div className="vendor-card-button skeleton-shimmer" />
              </div>
            ))
          : vendors.map((v) => {
              const name = v.storeName || v.name || 'Vendor';

              return (
                <Link
                  key={v._id}
                  href={`/vendors/${v._id}`}
                  className="vendor-card"
                  title={`Visit ${name}`}
                >
                  <div className="vendor-card-avatar-wrap">
                    <VendorAvatar src={v.profileImage} name={name} />
                    {v.isVerified && (
                      <span className="vendor-verified" title="Verified seller" role="img" aria-label="Verified seller">
                        <CheckIcon />
                      </span>
                    )}
                  </div>

                  <div className="vendor-card-details">
                    <span className="vendor-card-name">{name}</span>
                    <span className={`vendor-card-type${v.isVerified ? ' is-verified' : ''}`}>
                      {v.isVerified ? 'Verified seller' : 'CediMart seller'}
                    </span>
                  </div>

                  <span className="vendor-card-action">
                    Visit store <span aria-hidden="true">→</span>
                  </span>
                </Link>
              );
            })}
      </div>
    </section>
  );
}