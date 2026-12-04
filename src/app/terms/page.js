'use client';

import Link from 'next/link';

const LAST_UPDATED = 'December 4, 2026';
const CONTACT_EMAIL = 'support@cedimart.com';
const COMPANY_NAME = 'CediMart';

const SECTIONS = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    body: [
      `By accessing or using ${COMPANY_NAME} (the "Platform"), including our website, mobile application, and any related services, you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you must not use the Platform.`,
      `You must be at least 18 years old, or the age of legal majority in your jurisdiction, to create an account and make purchases. If you are under 18, you may only use the Platform under the supervision of a parent or legal guardian who agrees to these Terms on your behalf.`,
    ],
  },
  {
    id: 'accounts',
    title: '2. Accounts and Registration',
    body: [
      `To access certain features, you must register for an account. You agree to provide accurate, current, and complete information during registration and to keep that information up to date.`,
      `You are responsible for safeguarding your password and for all activity that occurs under your account. You must notify us immediately at ${CONTACT_EMAIL} if you suspect any unauthorized use of your account. We are not liable for any loss arising from your failure to protect your credentials.`,
      `We reserve the right to suspend or terminate accounts that violate these Terms, engage in fraudulent activity, or are used for abusive or illegal purposes.`,
    ],
  },
  {
    id: 'buyers',
    title: '3. Buyers and Purchases',
    body: [
      `When you place an order through the Platform, you are entering into a direct transaction with the independent vendor or seller listing the product. ${COMPANY_NAME} facilitates the transaction but is not the seller of record unless explicitly stated.`,
      `Prices, availability, delivery times, and product descriptions are set by vendors and may change without notice. You agree to pay all charges associated with your order, including applicable taxes and delivery fees, as shown at checkout.`,
      `We may refuse or cancel any order at our discretion, including where we suspect fraud, pricing errors, or stock unavailability. If payment has already been taken, we will issue a refund in accordance with our refund policy.`,
    ],
  },
  {
    id: 'vendors',
    title: '4. Vendors and Sellers',
    body: [
      `Vendors who list products on ${COMPANY_NAME} agree to provide accurate listings, honour the prices and availability they publish, and comply with all applicable laws, including consumer protection, tax, and product safety regulations.`,
      `Vendors are solely responsible for the products they sell, including their quality, legality, and delivery. ${COMPANY_NAME} may review, remove, or suspend listings that violate these Terms or applicable law, but does not guarantee the accuracy of any listing.`,
      `Commission, payout, and settlement terms for vendors are set out in the separate Vendor Agreement you accept when onboarding.`,
    ],
  },
  {
    id: 'payments',
    title: '5. Payments and Refunds',
    body: [
      `All payments are processed through our third-party payment providers. By making a payment, you agree to the terms of the relevant payment provider. ${COMPANY_NAME} does not store full card details on its servers.`,
      `Refunds are handled on a case-by-case basis in line with our Refund Policy and applicable consumer law. Where a refund is approved, it will be returned to the original payment method within a reasonable processing period.`,
      `You agree not to initiate chargebacks or disputes for orders that have been correctly fulfilled. Repeated or fraudulent chargebacks may result in account suspension.`,
    ],
  },
  {
    id: 'prohibited',
    title: '6. Prohibited Conduct',
    body: [
      `You agree not to: (a) use the Platform for any unlawful purpose; (b) list or purchase prohibited, counterfeit, stolen, or restricted goods; (c) impersonate another person or misrepresent your affiliation; (d) post defamatory, abusive, hateful, or obscene content; (e) attempt to gain unauthorized access to the Platform or another user's account; (f) scrape, reverse engineer, or interfere with the Platform's operation; or (g) use the Platform to send spam or unsolicited commercial messages.`,
      `Violation of this section may result in immediate suspension or termination of your account and, where appropriate, referral to law enforcement.`,
    ],
  },
  {
    id: 'content',
    title: '7. Content and Intellectual Property',
    body: [
      `The Platform, including its design, logos, text, graphics, and software, is owned by ${COMPANY_NAME} or its licensors and is protected by copyright, trademark, and other intellectual property laws. You may not copy, reproduce, or distribute any part of the Platform without our prior written consent.`,
      `When you upload content (such as product images, feed posts, or reviews), you grant ${COMPANY_NAME} a non-exclusive, worldwide, royalty-free licence to use, display, and distribute that content in connection with operating and promoting the Platform. You confirm that you own or have the right to share such content.`,
    ],
  },
  {
    id: 'disclaimers',
    title: '8. Disclaimers and Limitation of Liability',
    body: [
      `The Platform is provided on an "as is" and "as available" basis. To the fullest extent permitted by law, ${COMPANY_NAME} disclaims all warranties, express or implied, including fitness for a particular purpose, non-infringement, and uninterrupted or error-free operation.`,
      `To the maximum extent permitted by law, ${COMPANY_NAME} shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of profits, data, or goodwill, arising from your use of the Platform. Our total aggregate liability for any claim shall not exceed the greater of (a) the amount you paid to us in the six months preceding the claim, or (b) GHS 500.`,
      `Nothing in these Terms limits any liability that cannot be excluded under applicable law, including your statutory consumer rights.`,
    ],
  },
  {
    id: 'indemnity',
    title: '9. Indemnity',
    body: [
      `You agree to indemnify and hold harmless ${COMPANY_NAME}, its officers, employees, and agents from any claims, damages, losses, or expenses (including reasonable legal fees) arising from your breach of these Terms, your misuse of the Platform, or your violation of any law or third-party right.`,
    ],
  },
  {
    id: 'termination',
    title: '10. Suspension and Termination',
    body: [
      `We may suspend, restrict, or terminate your access to the Platform at any time, with or without notice, if you breach these Terms, if required by law, or if we reasonably believe your account poses a risk to other users or to ${COMPANY_NAME}.`,
      `You may close your account at any time by contacting ${CONTACT_EMAIL}. Closure does not affect any outstanding obligations, including pending orders, refunds, or amounts owed.`,
    ],
  },
  {
    id: 'changes',
    title: '11. Changes to These Terms',
    body: [
      `We may update these Terms from time to time. When we do, we will revise the "Last updated" date at the top of this page and, where the changes are material, notify you by email or in-app. Continued use of the Platform after changes take effect constitutes acceptance of the revised Terms.`,
    ],
  },
  {
    id: 'law',
    title: '12. Governing Law and Disputes',
    body: [
      `These Terms are governed by the laws of the Republic of Ghana. Any dispute arising out of or in connection with these Terms shall first be attempted to be resolved amicably. If unresolved, the dispute shall be subject to the exclusive jurisdiction of the courts of Ghana.`,
    ],
  },
  {
    id: 'contact',
    title: '13. Contact Us',
    body: [
      `If you have any questions about these Terms, please contact us at ${CONTACT_EMAIL}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <style>{`
        .tos-root {
          min-height: 100vh;
          background: #F8FAFC;
          font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
          color: #0F172A;
        }

        .tos-container {
          max-width: 820px;
          margin: 0 auto;
          padding: 48px 24px 96px;
        }

        .tos-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 600;
          color: #0D9488;
          text-decoration: none;
          margin-bottom: 24px;
          transition: opacity 0.15s ease;
        }

        .tos-back:hover { opacity: 0.75; }

        .tos-header {
          padding-bottom: 28px;
          margin-bottom: 36px;
          border-bottom: 1px solid #E2E8F0;
        }

        .tos-title {
          font-size: 34px;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin: 0 0 10px;
          color: #0F172A;
        }

        .tos-updated {
          font-size: 13.5px;
          font-weight: 600;
          color: #64748B;
        }

        .tos-intro {
          font-size: 15.5px;
          line-height: 1.7;
          color: #334155;
          margin: 0 0 12px;
        }

        .tos-toc {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          padding: 20px 24px;
          margin-bottom: 40px;
        }

        .tos-toc-title {
          font-size: 13px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #0D9488;
          margin: 0 0 12px;
        }

        .tos-toc-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 8px 24px;
        }

        .tos-toc-list a {
          font-size: 14px;
          font-weight: 600;
          color: #475569;
          text-decoration: none;
          line-height: 1.5;
          transition: color 0.15s ease;
        }

        .tos-toc-list a:hover { color: #0D9488; }

        .tos-section {
          margin-bottom: 36px;
          scroll-margin-top: 24px;
        }

        .tos-section h2 {
          font-size: 19px;
          font-weight: 800;
          letter-spacing: -0.01em;
          color: #0F172A;
          margin: 0 0 12px;
        }

        .tos-section p {
          font-size: 15px;
          line-height: 1.75;
          color: #334155;
          margin: 0 0 12px;
        }

        .tos-section p:last-child { margin-bottom: 0; }

        .tos-footer {
          margin-top: 48px;
          padding-top: 28px;
          border-top: 1px solid #E2E8F0;
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          justify-content: space-between;
          align-items: center;
        }

        .tos-footer-text {
          font-size: 13.5px;
          color: #64748B;
          font-weight: 500;
        }

        .tos-footer-links {
          display: flex;
          gap: 20px;
        }

        .tos-footer-links a {
          font-size: 13.5px;
          font-weight: 600;
          color: #0D9488;
          text-decoration: none;
        }

        .tos-footer-links a:hover { text-decoration: underline; }

        @media (max-width: 600px) {
          .tos-container { padding: 32px 18px 88px; }
          .tos-title { font-size: 27px; }
          .tos-toc-list { grid-template-columns: 1fr; }
          .tos-footer { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <main className="tos-root">
        <div className="tos-container">
          <Link href="/" className="tos-back">
            ← Back to {COMPANY_NAME}
          </Link>

          <header className="tos-header">
            <h1 className="tos-title">Terms of Service</h1>
            <p className="tos-updated">Last updated: {LAST_UPDATED}</p>
          </header>

          <p className="tos-intro">
            Welcome to {COMPANY_NAME}. These Terms of Service explain the rules
            for using our platform, buying and selling products, and how we
            handle disputes. Please read them carefully before using{' '}
            {COMPANY_NAME}.
          </p>

          <nav className="tos-toc" aria-label="Table of contents">
            <p className="tos-toc-title">On this page</p>
            <ul className="tos-toc-list">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          {SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="tos-section"
              aria-labelledby={`${section.id}-heading`}
            >
              <h2 id={`${section.id}-heading`}>{section.title}</h2>
              {section.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </section>
          ))}

          <footer className="tos-footer">
            <p className="tos-footer-text">
              © {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
            </p>
            <div className="tos-footer-links">
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/refund">Refund Policy</Link>
              <Link href="/contact">Contact Us</Link>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
}