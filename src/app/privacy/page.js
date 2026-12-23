'use client';

import Link from 'next/link';

const LAST_UPDATED = 'December 4, 2026';
const CONTACT_EMAIL = 'support@cedimart.com';
const COMPANY_NAME = 'CediMart';

const SECTIONS = [
  {
    id: 'overview',
    title: '1. Overview',
    body: [
      `This Privacy Policy explains how ${COMPANY_NAME} ("we", "us", or "our") collects, uses, shares, and protects personal information when you use our website, mobile application, and related services (the "Platform").`,
      `We are committed to protecting your privacy in accordance with the Ghana Data Protection Act, 2012 (Act 843) and other applicable laws. By using the Platform, you consent to the practices described in this Policy. If you do not agree, please do not use the Platform.`,
    ],
  },
  {
    id: 'information',
    title: '2. Information We Collect',
    body: [
      `Account information. When you create an account, we collect your name, phone number, email address, and password (stored in hashed form). Vendors additionally submit a government-issued ID and, where applicable, student identification for verification.`,
      `Transaction information. When you place an order, we collect details of the products purchased, delivery addresses, order history, and payment confirmation references. We do not store full card numbers — payments are processed by our third-party payment providers.`,
      `Content you create. We collect the photos, videos, descriptions, reviews, feed posts, and messages you upload or send through the Platform, including conversations between buyers and vendors.`,
      `Location information. With your permission, we collect approximate location data (such as your city or area) to help show nearby vendors and estimate delivery. You can disable location access in your device settings, though some features may not work as intended.`,
      `Device and usage information. We automatically collect technical information such as device type, operating system, app version, IP address, and how you interact with the Platform (pages viewed, searches, taps).`,
    ],
  },
  {
    id: 'use',
    title: '3. How We Use Your Information',
    body: [
      `We use your information to operate the Platform, including: creating and managing your account; processing orders and payments; facilitating chat between buyers and vendors; verifying vendor identities; preventing fraud and abuse; and providing customer support.`,
      `We also use information to improve the Platform — for example, to power CediAi search results, recommend relevant listings, and analyse usage patterns so we can fix problems and build better features.`,
      `With your consent, we may send you notifications about your orders, account activity, and Platform updates. You can manage notification preferences in your device settings.`,
      `We may use aggregated, de-identified information for research, analytics, and reporting. Such information cannot reasonably be used to identify you.`,
    ],
  },
  {
    id: 'sharing',
    title: '4. How We Share Your Information',
    body: [
      `With other users. Vendors see the information you provide when you message them or place an order, such as your name, delivery details, and chat messages. Buyers see the public information a vendor chooses to display on their shop page.`,
      `With service providers. We share information with trusted third parties who help us operate the Platform — such as payment processors, cloud hosting providers, notification services, and analytics providers. These providers are contractually required to protect your information and may only use it to provide services to us.`,
      `For legal reasons. We may disclose information if required by law, regulation, or legal process, or if we believe in good faith that disclosure is necessary to protect our rights, your safety, or the safety of others, or to investigate fraud or illegal activity.`,
      `Business transfers. If ${COMPANY_NAME} is involved in a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction. We will notify you before your information is transferred and becomes subject to a different privacy policy.`,
      `We do not sell your personal information to third parties.`,
    ],
  },
  {
    id: 'chat',
    title: '5. Chat and Messages',
    body: [
      `Conversations between buyers and vendors take place inside the Platform. We store these messages so both parties can access their history and so we can investigate reports of abuse, fraud, or prohibited conduct.`,
      `We do not routinely read your chats, but we may review them when: you or another user reports a problem; we detect suspicious activity through automated systems; or we are required to do so by law.`,
      `Do not share sensitive information (such as full card numbers, passwords, or one-time codes) in chat. Legitimate sellers will never ask for these.`,
    ],
  },
  {
    id: 'cookies',
    title: '6. Cookies and Similar Technologies',
    body: [
      `We use cookies and similar technologies to keep you signed in, remember your preferences, and understand how the Platform is used. You can control cookies through your browser settings, though disabling them may affect certain features.`,
      `We may use analytics tools that set their own cookies. These tools help us understand traffic and usage patterns but are not used to identify you personally.`,
    ],
  },
  {
    id: 'security',
    title: '7. How We Protect Your Information',
    body: [
      `We use industry-standard safeguards, including encryption in transit (HTTPS/TLS), hashed passwords, access controls, and regular monitoring, to protect your information against unauthorized access, loss, or misuse.`,
      `No method of transmission or storage is completely secure. While we work hard to protect your information, we cannot guarantee absolute security. If you believe your account has been compromised, contact us immediately at ${CONTACT_EMAIL}.`,
    ],
  },
  {
    id: 'retention',
    title: '8. How Long We Keep Your Information',
    body: [
      `We keep your information for as long as your account is active or as needed to provide the Platform. We also retain information where required by law — for example, transaction records for tax and accounting purposes — or as necessary to resolve disputes, prevent fraud, and enforce our agreements.`,
      `When information is no longer needed, we delete it or anonymise it so it can no longer be linked to you.`,
    ],
  },
  {
    id: 'rights',
    title: '9. Your Rights',
    body: [
      `Under the Ghana Data Protection Act, 2012 (Act 843), you have the right to: access the personal information we hold about you; request correction of inaccurate information; request deletion of your information (subject to legal retention requirements); object to or restrict certain processing; and withdraw consent where processing is based on consent.`,
      `To exercise any of these rights, contact us at ${CONTACT_EMAIL}. We will respond within a reasonable time and may ask you to verify your identity before acting on your request.`,
      `You can also update much of your information directly in the app, and you can close your account at any time.`,
    ],
  },
  {
    id: 'children',
    title: '10. Children',
    body: [
      `The Platform is not intended for children under 18. We do not knowingly collect personal information from children. If we learn that we have collected information from a child without appropriate consent, we will take steps to delete it. If you believe a child has provided us with information, please contact us at ${CONTACT_EMAIL}.`,
    ],
  },
  {
    id: 'international',
    title: '11. International Transfers',
    body: [
      `Some of our service providers store or process information outside Ghana. Where information is transferred across borders, we take steps to ensure it receives an appropriate level of protection consistent with applicable law.`,
    ],
  },
  {
    id: 'changes',
    title: '12. Changes to This Policy',
    body: [
      `We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date at the top of this page and, where the changes are material, notify you by email or in-app. Continued use of the Platform after changes take effect constitutes acceptance of the revised Policy.`,
    ],
  },
  {
    id: 'contact',
    title: '13. Contact Us',
    body: [
      `If you have questions about this Privacy Policy or how we handle your information, please contact us at ${CONTACT_EMAIL}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <style>{`
        .pp-root {
          min-height: 100vh;
          background: #FFFFFF;
          font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
          color: #14213D;
        }

        .pp-container {
          max-width: 820px;
          margin: 0 auto;
          padding: 48px 24px 96px;
        }

        .pp-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 600;
          color: #0F2347;
          text-decoration: none;
          margin-bottom: 24px;
          transition: opacity 0.15s ease;
        }

        .pp-back:hover { opacity: 0.75; }

        .pp-header {
          padding-bottom: 28px;
          margin-bottom: 36px;
          border-bottom: 1px solid #E4E8EE;
        }

        .pp-title {
          font-size: 34px;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin: 0 0 10px;
          color: #14213D;
        }

        .pp-updated {
          font-size: 13.5px;
          font-weight: 600;
          color: #7D8797;
        }

        .pp-intro {
          font-size: 15.5px;
          line-height: 1.7;
          color: #4B5A75;
          margin: 0 0 12px;
        }

        .pp-toc {
          background: #F3F5F8;
          border: 1px solid #E4E8EE;
          border-radius: 14px;
          padding: 20px 24px;
          margin-bottom: 40px;
        }

        .pp-toc-title {
          font-size: 13px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #0F2347;
          margin: 0 0 12px;
        }

        .pp-toc-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 8px 24px;
        }

        .pp-toc-list a {
          font-size: 14px;
          font-weight: 600;
          color: #4B5A75;
          text-decoration: none;
          line-height: 1.5;
          transition: color 0.15s ease;
        }

        .pp-toc-list a:hover { color: #EA580C; }

        .pp-section {
          margin-bottom: 36px;
          scroll-margin-top: 24px;
        }

        .pp-section h2 {
          font-size: 19px;
          font-weight: 800;
          letter-spacing: -0.01em;
          color: #14213D;
          margin: 0 0 12px;
        }

        .pp-section p {
          font-size: 15px;
          line-height: 1.75;
          color: #4B5A75;
          margin: 0 0 12px;
        }

        .pp-section p:last-child { margin-bottom: 0; }

        .pp-footer {
          margin-top: 48px;
          padding-top: 28px;
          border-top: 1px solid #E4E8EE;
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          justify-content: space-between;
          align-items: center;
        }

        .pp-footer-text {
          font-size: 13.5px;
          color: #7D8797;
          font-weight: 500;
        }

        .pp-footer-links {
          display: flex;
          gap: 20px;
        }

        .pp-footer-links a {
          font-size: 13.5px;
          font-weight: 600;
          color: #0F2347;
          text-decoration: none;
        }

        .pp-footer-links a:hover { text-decoration: underline; }

        @media (max-width: 600px) {
          .pp-container { padding: 32px 18px 88px; }
          .pp-title { font-size: 27px; }
          .pp-toc-list { grid-template-columns: 1fr; }
          .pp-footer { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <main className="pp-root">
        <div className="pp-container">
          <Link href="/" className="pp-back">
            ← Back to {COMPANY_NAME}
          </Link>

          <header className="pp-header">
            <h1 className="pp-title">Privacy Policy</h1>
            <p className="pp-updated">Last updated: {LAST_UPDATED}</p>
          </header>

          <p className="pp-intro">
            Your privacy matters to us. This Privacy Policy explains what
            information {COMPANY_NAME} collects, how we use it, who we share it
            with, and the rights you have over your data.
          </p>

          <nav className="pp-toc" aria-label="Table of contents">
            <p className="pp-toc-title">On this page</p>
            <ul className="pp-toc-list">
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
              className="pp-section"
              aria-labelledby={`${section.id}-heading`}
            >
              <h2 id={`${section.id}-heading`}>{section.title}</h2>
              {section.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </section>
          ))}

          <footer className="pp-footer">
            <p className="pp-footer-text">
              © {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
            </p>
            <div className="pp-footer-links">
              <Link href="/terms">Terms of Service</Link>
              <Link href="/refund">Refund Policy</Link>
              <Link href="/contact">Contact Us</Link>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
}