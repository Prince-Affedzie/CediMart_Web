// src/components/Home/ProductCard.jsx
'use client';

import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { fmtPrice } from '@/utils/formatPrice';
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON } from './constants';

// ── Styles (kept in this file) ──────────────────────────────────────────────
const CARD_CSS = `
.prod-card-link { display: block; height: 100%; color: inherit; text-decoration: none; font-family: inherit; }
.prod-card-link:focus-visible { outline: 2px solid #EA580C; outline-offset: 3px; border-radius: 16px; }

.prod-card {
  display: flex; flex-direction: column; height: 100%;
  background: #FFFFFF; border: 1px solid #EADFCC; border-radius: 16px; overflow: hidden;
  transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease;
}
@media (hover: hover) {
  .prod-card:hover {
    transform: translateY(-4px);
    border-color:rgba(15,35,71,.25);
    box-shadow: 0 14px 32px rgba(15,35,71,.14);
  }
  .prod-card:hover .prod-img { transform: scale(1.04); }
}

.prod-img-wrap { position: relative; aspect-ratio: 4 / 3; background: #F5EBDC; overflow: hidden; }
.prod-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .35s ease; }
.prod-img-placeholder { width: 100%; height: 100%; display: grid; place-items: center; color: #7D8797; }

.prod-badges { position: absolute; top: 10px; left: 10px; display: flex; gap: 6px; flex-wrap: wrap; }
.prod-badge { padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 700; line-height: 1.4; }
.prod-badge-sale { background: #EA580C; color: #fff; box-shadow: 0 4px 10px -4px rgba(234,88,12,.6); }

.prod-info { display: flex; flex-direction: column; gap: 6px; padding: 12px 14px 14px; flex: 1; }
.prod-cat {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 11.5px; font-weight: 600; color: #7D8797; text-transform: capitalize;
}

.prod-name {
  margin: 0; font-size: 14.5px; font-weight: 600; line-height: 1.35; color: #14213D;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  min-height: calc(1.35em * 2);
}

.prod-price-row { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; margin-top: auto; padding-top: 4px; }
.prod-price { font-size: 18px; font-weight: 800; letter-spacing: -.01em; color: #EA580C; font-variant-numeric: tabular-nums; }
.prod-original { font-size: 12.5px; color: #7D8797; font-variant-numeric: tabular-nums; }

.prod-foot {
  display: flex; align-items: center; gap: 5px; padding-top: 8px;
  border-top: 1px solid #F1E7D8; font-size: 12px; color: #7D8797;
}
.prod-campus { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

@media (max-width: 480px) {
  .prod-info { padding: 10px 11px 12px; }
  .prod-name { font-size: 13.5px; }
  .prod-price { font-size: 16px; }
}

@media (prefers-reduced-motion: reduce) {
  .prod-card, .prod-img { transition: none; }
  .prod-card:hover { transform: none; }
}
`;

// `href` + `precedence` let React 19 (Next 15) inject this once and dedupe it
// across every card. On React 18 it still works as a normal <style> tag.
function CardStyles() {
  return (
    <style href="prod-card-styles" precedence="default">
      {CARD_CSS}
    </style>
  );
}

export default function ProductCard({ product, index = 0, skeleton = false }) {
  // ── Skeleton branch (shimmer styles live in home.css) ─────────────────────
  if (skeleton) {
    return (
      <div className="prod-card prod-card-skeleton" aria-hidden="true">
        <CardStyles />
        <div className="prod-img-wrap prod-skeleton-img" />
        <div className="prod-info">
          <div className="prod-skeleton-line" style={{ width: '65%' }} />
          <div className="prod-skeleton-line" style={{ width: '45%' }} />
          <div
            className="prod-skeleton-line prod-skeleton-line-lg"
            style={{ width: '55%' }}
          />
        </div>
      </div>
    );
  }

  // ── Real card ─────────────────────────────────────────────────────────────
  if (!product || !product._id) return null;

  const img = product.images?.[0] || product.image || null;
  const CategoryIcon = CATEGORY_ICONS[product.category] || DEFAULT_CATEGORY_ICON;

  const isOnSale =
    product.discountInfo?.isOnSale &&
    product.discountInfo?.originalPrice > product.price;

  const pct = isOnSale
    ? Math.round(
        ((product.discountInfo.originalPrice - product.price) /
          product.discountInfo.originalPrice) *
          100
      )
    : null;

  const locationLabel =
    product.location?.area ||
    product.location?.city ||
    product.campus ||
    null;

  return (
    <Link href={`/product/${product._id}`} className="prod-card-link">
      <CardStyles />
      <article className="prod-card" style={{ animationDelay: `${index * 60}ms` }}>
        <div className="prod-img-wrap">
          {img ? (
            <img
              src={img}
              alt={product.name || 'Product'}
              className="prod-img"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  'https://placehold.co/400x300/F5EBDC/7D8797?text=No+Image';
              }}
            />
          ) : (
            <div className="prod-img-placeholder">
              <CategoryIcon size={44} strokeWidth={1.4} />
            </div>
          )}

          {isOnSale && (
            <div className="prod-badges">
              <span className="prod-badge prod-badge-sale">-{pct}%</span>
            </div>
          )}
        </div>

        <div className="prod-info">
          <span className="prod-cat">
            <CategoryIcon size={12} strokeWidth={2.2} />
            {product.category?.replace(/-/g, ' ') || 'Other'}
          </span>

          <h3 className="prod-name">{product.name}</h3>

          <div className="prod-price-row">
            <span className="prod-price">{fmtPrice(product.price)}</span>
            {isOnSale && (
              <s className="prod-original">
                {fmtPrice(product.discountInfo.originalPrice)}
              </s>
            )}
          </div>

          {locationLabel && (
            <div className="prod-foot">
              <MapPin size={13} strokeWidth={2} />
              <span className="prod-campus">{locationLabel}</span>
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}