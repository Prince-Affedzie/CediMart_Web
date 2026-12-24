'use client';

import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Home, PlayCircle, Store, ShoppingCart, User, MessageSquare } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useChat } from '@/context/ChatContext';

const TABS = [
  { key: 'home',     label: 'Home',    href: '/',         icon: Home },
  { key: 'shop',     label: 'Shop',    href: '/listings', icon: Store },
  { key: 'feed',     label: 'Feed',    href: '/feed',     icon: PlayCircle },
  { key: 'messages', label: 'Inbox',   href: '/messages', icon: MessageSquare, showBadge: true, badgeType: 'unread' },
  { key: 'profile',  label: 'Profile', href: '/account',  icon: User, requiresAuth: true },
];

export default function MobileTabBar() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount = 0 } = useCart();
  const { isAuthenticated } = useAuth();
  const { totalUnread = 0 } = useChat();

  const safeUnread = isAuthenticated ? totalUnread : 0;
  const safeCartCount = isAuthenticated ? cartCount : 0;

  const isActive = (tab) => {
    if (tab.href === '/') return pathname === '/';
    return pathname === tab.href || pathname.startsWith(`${tab.href}/`);
  };

  return (
    <>
      <style>{`
        .mtb-wrap {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 400;
          display: none;
          background: rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          border-top: 1px solid #E4E8EE;
          box-shadow: 0 -4px 20px rgba(15, 35, 71, 0.06);
          padding-bottom: env(safe-area-inset-bottom, 0px);
        }

        .mtb-row {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          height: 60px;
          max-width: 560px;
          margin: 0 auto;
        }

        .mtb-tab {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 3px;
          text-decoration: none;
          color: #6B7A93;
          font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.01em;
          transition: color 0.18s ease, transform 0.18s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .mtb-tab:active {
          transform: scale(0.94);
        }

        .mtb-tab.is-active {
          color: #EA580C;
          font-weight: 700;
        }

        .mtb-tab-icon-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 28px;
          transition: background 0.2s ease;
          border-radius: 9px;
        }

        .mtb-tab.is-active .mtb-tab-icon-wrap {
          background: rgba(234, 88, 12, 0.10);
        }

        .mtb-tab.is-active::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 24px;
          height: 2px;
          border-radius: 0 0 2px 2px;
          background: #EA580C;
        }

        .mtb-badge {
          position: absolute;
          top: -3px;
          right: -1px;
          min-width: 16px;
          height: 16px;
          padding: 0 4px;
          border-radius: 8px;
          background: #EA580C;
          color: #FFFFFF;
          font-size: 9.5px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid #FFFFFF;
          line-height: 1;
        }

        @media (max-width: 768px) {
          .mtb-wrap { display: block; }
        }
      `}</style>

      <nav className="mtb-wrap" aria-label="Primary navigation">
        <div className="mtb-row">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = isActive(tab);

            // Pick the correct count based on tab type
            const badgeCount = tab.badgeType === 'unread' ? safeUnread : safeCartCount;
            const showBadge = tab.showBadge && badgeCount > 0;

            return (
              <Link
                key={tab.key}
                href={tab.href}
                className={`mtb-tab${active ? ' is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  if (tab.requiresAuth && !isAuthenticated) {
                    e.preventDefault();
                    router.push('/login?redirect=/account');
                  }
                }}
              >
                <span className="mtb-tab-icon-wrap">
                  <Icon size={24} strokeWidth={active ? 2.4 : 2} />
                  {showBadge && (
                    <span className="mtb-badge">
                      {badgeCount > 99 ? '99+' : badgeCount}
                    </span>
                  )}
                </span>
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}