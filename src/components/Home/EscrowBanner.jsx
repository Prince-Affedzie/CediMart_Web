// src/components/Home/EscrowBanner.jsx
'use client';

import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  Wallet,
  Truck,
  BadgeCheck,
  ArrowRight,
  Headset,
} from 'lucide-react';

const STEPS = [
  {
    icon: Wallet,
    title: 'You pay into escrow',
    text: 'Your money goes to us, not straight to the seller.',
  },
  {
    icon: Truck,
    title: 'Seller ships your order',
    text: 'They send it knowing the payment is already secured.',
  },
  {
    icon: BadgeCheck,
    title: 'You confirm, seller is paid',
    text: 'Funds are released only after you confirm delivery.',
  },
];

const TRUST = [
  { icon: Lock, label: 'Funds held securely' },
  { icon: ShieldCheck, label: 'Buyer protection' },
  { icon: Headset, label: 'Dispute support' },
];

export default function EscrowBanner() {
  return (
    <section className="eb" aria-labelledby="eb-title">
      <style>{`
        .eb {
          --eb-navy: #0F2347;
          --eb-navy-2: #1B3566;
          --eb-brand: #EA580C;
          --eb-bright: #F97316;
          --eb-peach: #FDBA74;
          position: relative;
          overflow: hidden;
          margin: 40px 0;
          padding: clamp(28px, 4.5vw, 52px);
          border-radius: 24px;
          color: #fff;
          font-family: inherit; /* Inter from the root layout */
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
          align-items: center;
          gap: clamp(28px, 5vw, 56px);
          background:
            radial-gradient(760px 380px at 100% 0%, rgba(249,115,22,.30), transparent 62%),
            radial-gradient(560px 340px at 0% 110%, rgba(8,20,45,.6), transparent 65%),
            linear-gradient(135deg, var(--eb-navy) 0%, var(--eb-navy-2) 100%);
          box-shadow: 0 24px 48px -24px rgba(15,35,71,.6);
        }

        /* Soft concentric rings behind the card */
        .eb::before,
        .eb::after {
          content: '';
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(249,115,22,.2);
          pointer-events: none;
        }
        .eb::before { width: 520px; height: 520px; right: -140px; top: -180px; }
        .eb::after  { width: 340px; height: 340px; right: -50px;  top: -90px; }

        .eb-content { position: relative; z-index: 1; max-width: 540px; }

        .eb-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px 6px 8px;
          margin-bottom: 18px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 600;
          color: var(--eb-peach);
          background: rgba(249,115,22,.14);
          border: 1px solid rgba(249,115,22,.4);
        }
        .eb-tag-icon {
          display: grid;
          place-items: center;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: var(--eb-brand);
          color: #fff;
        }

        .eb-title {
          margin: 0 0 12px;
          font-size: clamp(26px, 3.4vw, 40px);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -.02em;
          color: #fff;
        }
        .eb-text {
          margin: 0 0 24px;
          max-width: 46ch;
          font-size: 15.5px;
          line-height: 1.65;
          color: rgba(255,255,255,.82);
        }

        .eb-trust {
          list-style: none;
          margin: 0 0 28px;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: 10px 22px;
        }
        .eb-trust li {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13.5px;
          font-weight: 500;
          color: rgba(255,255,255,.92);
        }
        .eb-trust svg { color: var(--eb-peach); flex-shrink: 0; }

        .eb-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 24px;
          border-radius: 999px;
          background: var(--eb-brand);
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 10px 22px -8px rgba(234,88,12,.7);
          transition: transform .18s ease, box-shadow .18s ease, background .18s ease;
        }
        .eb-btn svg { transition: transform .18s ease; }
        .eb-btn:hover {
          background: var(--eb-bright);
          transform: translateY(-1px);
          box-shadow: 0 14px 26px -8px rgba(234,88,12,.8);
        }
        .eb-btn:hover svg { transform: translateX(3px); }
        .eb-btn:focus-visible { outline: 3px solid var(--eb-peach); outline-offset: 3px; }

        /* The flow card */
        .eb-flow {
          position: relative;
          z-index: 1;
          padding: 22px;
          border-radius: 20px;
          background: #FFFDF9;
          color: var(--eb-navy);
          box-shadow: 0 24px 48px -20px rgba(8,20,45,.7);
        }
        .eb-flow-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 18px;
          padding-bottom: 14px;
          border-bottom: 1px solid #EADFCC;
          font-size: 14px;
          font-weight: 700;
        }
        .eb-flow-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          color: #C2410C;
          background: #FFF1E3;
        }

        .eb-steps { list-style: none; margin: 0; padding: 0; }
        .eb-step {
          position: relative;
          display: flex;
          gap: 14px;
          padding-bottom: 20px;
        }
        .eb-step:last-child { padding-bottom: 0; }
        /* connecting line between step icons */
        .eb-step:not(:last-child)::before {
          content: '';
          position: absolute;
          left: 19px;
          top: 42px;
          bottom: 2px;
          width: 2px;
          background: repeating-linear-gradient(
            to bottom, #F6BE8E 0 4px, transparent 4px 8px
          );
        }
        .eb-step-icon {
          flex-shrink: 0;
          display: grid;
          place-items: center;
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: #FFF1E3;
          border: 1px solid #FBD5B0;
          color: #C2410C;
        }
        .eb-step:last-child .eb-step-icon {
          background: var(--eb-brand);
          border-color: var(--eb-brand);
          color: #fff;
        }
        .eb-step-title { margin: 1px 0 2px; font-size: 14.5px; font-weight: 700; color: var(--eb-navy); }
        .eb-step-text { margin: 0; font-size: 13.5px; line-height: 1.5; color: #5B6A85; }

        @media (max-width: 860px) {
          .eb { grid-template-columns: 1fr; }
          .eb-content { max-width: none; }
        }
        @media (max-width: 480px) {
          .eb { border-radius: 18px; }
          .eb-flow { padding: 18px; }
          .eb-btn { width: 100%; justify-content: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .eb-btn, .eb-btn svg { transition: none; }
          .eb-btn:hover, .eb-btn:hover svg { transform: none; }
        }
      `}</style>

      <div className="eb-content">
        <span className="eb-tag">
          <span className="eb-tag-icon" aria-hidden="true">
            <ShieldCheck size={14} strokeWidth={2.4} />
          </span>
          Secure transactions
        </span>

        <h2 id="eb-title" className="eb-title">
          Your money is safe with us
        </h2>
        <p className="eb-text">
          We hold your payment securely until your order arrives. Sellers only
          get paid after you confirm delivery.
        </p>

        <ul className="eb-trust">
          {TRUST.map(({ icon: Icon, label }) => (
            <li key={label}>
              <Icon size={18} strokeWidth={2} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>

        <Link href="/listings" className="eb-btn">
          Shop with confidence
          <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}