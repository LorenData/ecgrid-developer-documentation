// AI Attribution — Loren Data AI Use Policy §8.2
// Tool:        Claude Code (Anthropic)
// 2026-05-07: ECGrid branded homepage — replaces Docusaurus default - Greg Kolinski
// 2026-05-08: Logo-forward hero, ECGrid palette accents, Roboto Condensed - Greg Kolinski
// 2026-05-12: Add Transformation API card, hero badge/button, quick link - Greg Kolinski
// 2026-05-12: Add Catalog API card, hero badge/button, quick link - Greg Kolinski
// 2026-07-06: Add MCP card, hero badge/button, quick link, and badge/card variants - Greg Kolinski
// 2026-07-20: Update MCP card bullets for multi-credential model (GPA DataSync) - Greg Kolinski
// 2026-11-30: New face — homepage in the ECGrid family look (mcp.ecgrid.io, developer.ecgrid.com, ecgrid.com): full-screen hero, solution-first capability cards, ecgrid.com hover behavior; every live link kept - Charles
// 2026-11-30: Answer-engine readiness: descriptive page title, Organization/WebSite JSON-LD, word spaces before line breaks in headings - Charles
// 2026-12-07: Promote Transformation API to hero button; point Transformation API card at /docs/simplify-api/overview (matches REST/SOAP pattern) - Greg Kolinski

import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Heading from '@theme/Heading';
import styles from './index.module.css';

/* ------------------------------------------------------------------ */
/* Shared bits                                                           */
/* ------------------------------------------------------------------ */

function Eyebrow({ children }: { children: ReactNode }): ReactNode {
  return <p className={styles.eyebrow}>{children}</p>;
}

type Target = { to?: string; href?: string };

function SmartLink({ to, href, className, children }: Target & { className?: string; children: ReactNode }): ReactNode {
  return href ? (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
  ) : (
    <Link className={className} to={to!}>{children}</Link>
  );
}

/* ------------------------------------------------------------------ */
/* Hero: fills the first screen below the navbar                         */
/* ------------------------------------------------------------------ */

const heroApis: (Target & { label: string })[] = [
  { label: 'Data Sync & Catalog API', href: 'https://globalproductaccess.com/swagger/index.html' },
  { label: 'ECGrid MCP', to: '/docs/mcp/overview' },
];

function Hero(): ReactNode {
  return (
    <header className={clsx(styles.band, styles.hero)}>
      <div className={clsx('container', styles.heroInner)}>
        <Eyebrow>Programmable Services for Supply Chains and B2B</Eyebrow>
        <Heading as="h1" className={styles.heroTitle}>
          Stop building the <em>network layer.</em>
        </Heading>
        <p className={styles.heroSub}>
          Connect your application to the global ECGrid B2B network: provision mailboxes,
          route any-to-any documents, transform and map EDI between standards, and embed
          enterprise integration directly into your platform.
        </p>
        <div className={styles.heroButtons}>
          <Link className={clsx(styles.btn, styles.btnPrimary, styles.btnArrow)} to="/docs/getting-started/platform-overview">
            Get Started
          </Link>
          <Link className={clsx(styles.btn, styles.btnGhost)} to="/docs/rest-api/overview">
            REST API Reference
          </Link>
          <Link className={clsx(styles.btn, styles.btnGhost)} to="/docs/soap-api/overview">
            SOAP API Reference
          </Link>
          <Link className={clsx(styles.btn, styles.btnGhost)} to="/docs/simplify-api/overview">
            Transformation API Reference
          </Link>
        </div>
        <p className={styles.heroMore}>
          <span>Also:</span>
          {heroApis.map((a) => (
            <SmartLink key={a.label} to={a.to} href={a.href} className={styles.heroMoreLink}>
              {a.label}
            </SmartLink>
          ))}
        </p>
      </div>
      <a className={styles.scrollCue} href="#capabilities" aria-label="Scroll to capabilities">
        <span aria-hidden="true" />
      </a>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Capabilities: lead with the solution; the problem it solves follows.  */
/* Body text is the live capability text, unchanged.                     */
/* ------------------------------------------------------------------ */

type Capability = { solution: string; answer: string; problem: string; capability: string };

const capabilities: Capability[] = [
  {
    solution: 'One API for every trading partner connection.',
    answer: 'AS2, SFTP, FTPS, OFTP, X.400, ebXML, and X12.56 VAN interconnects, unified behind a single API.',
    problem: 'Every trading partner wants a different connection.',
    capability: 'Protocol Support',
  },
  {
    solution: 'Route any format to any partner.',
    answer: 'Route X12, EDIFACT, XML, JSON, and custom formats between trading partners without conversion constraints.',
    problem: 'Every partner sends a different format.',
    capability: 'Format Flexibility',
  },
  {
    solution: 'Onboard partners in code.',
    answer: 'Create, configure, and manage trading partner mailboxes programmatically. No support tickets, no waiting.',
    problem: 'Onboarding a partner waits on a ticket.',
    capability: 'Mailbox Management',
  },
  {
    solution: 'See every document, end to end.',
    answer: 'Track every interchange end-to-end. Eliminate blind spots with live status, delivery receipts, and event callbacks.',
    problem: 'Nobody can say where a document went.',
    capability: 'Document Tracking',
  },
  {
    solution: 'B2B that looks like your product.',
    answer: 'Brand the experience as your own. Embed provisioning, monitoring, and operations directly into your platform UI.',
    problem: 'Your customers want B2B inside your product.',
    capability: 'Platform Integration',
  },
  {
    solution: 'Let events drive the workflow.',
    answer: 'Define workflows triggered by document arrival, error conditions, or trading partner events via callbacks.',
    problem: 'Exceptions still need a person watching.',
    capability: 'Automation',
  },
];

function Capabilities(): ReactNode {
  return (
    <section id="capabilities" className={styles.section}>
      <div className="container">
        <Eyebrow>Why build on ECGrid</Eyebrow>
        <Heading as="h2" className={styles.sectionTitle}>
          The hard parts of B2B, <em>already built.</em>
        </Heading>
        <p className={styles.sectionSub}>
          ECGrid functions as an API-first EDI communication switch serving ISVs, SaaS platforms, and integration providers.
        </p>
        <ol className={styles.capGrid}>
          {capabilities.map((c, i) => (
            <li key={c.capability} className={clsx(styles.card, styles.paperCard)}>
              <span className={styles.cardIndex}>{`${String(i + 1).padStart(2, '0')} · ${c.capability}`}</span>
              <Heading as="h3" className={styles.capTitle}>{c.solution}</Heading>
              <p className={styles.capAnswer}>{c.answer}</p>
              <p className={styles.capProblem}><span>Solves</span>{c.problem}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Choose your API (card text from the live portal)                      */
/* ------------------------------------------------------------------ */

type ApiCard = Target & {
  title: string;
  description: string;
  bullets: string[];
  linkLabel: string;
};

const apiCards: ApiCard[] = [
  {
    title: 'REST API',
    description: 'JSON over HTTPS, stateless, and callable from any language or platform. Actively developed with new features and endpoints.',
    bullets: [
      '121 endpoints across 16 resource groups',
      'Equivalent coverage to the SOAP API',
      'X-API-Key header or Bearer JWT authentication',
      'Base URL: rest.ecgrid.io',
    ],
    to: '/docs/rest-api/overview',
    linkLabel: 'REST API Reference',
  },
  {
    title: 'ECGridOS SOAP API',
    description: 'Full WSDL-based SOAP API with equivalent coverage across all platform resources. Stable and production-ready.',
    bullets: [
      '242 endpoints for fine grain control',
      'XML/SOAP over HTTPS',
      'SessionID authentication (Login / Logout)',
      'Base URL: os.ecgrid.io/v4.1/prod/ECGridOS.asmx',
    ],
    to: '/docs/soap-api/overview',
    linkLabel: 'SOAP API Reference',
  },
  {
    title: 'Transformation API',
    description: 'AI-powered EDI transformation, mapping, and business process automation. Connect ERPs, automate document flows, and manage trading partner certifications.',
    bullets: [
      '289 operations across 151 resource paths',
      'AI-assisted mapping and code generation',
      'ERP connections: SAP, Business Central, Infor, Zoho',
      'Base URL: simplify.ecgrid.com',
    ],
    to: '/docs/simplify-api/overview',
    linkLabel: 'Transformation API Reference',
  },
  {
    title: 'Data Sync & Catalog API',
    description: 'Product catalog management and B2B data sharing. Publish product catalogs, manage subscriptions, and synchronize product data with trading partners.',
    bullets: [
      '186 operations across 8 resource groups',
      'Catalog publish, subscribe, and invitation flows',
      'Chat, company management, and dashboard reporting',
      'Base URL: globalproductaccess.com',
    ],
    href: 'https://globalproductaccess.com/swagger/index.html',
    linkLabel: 'Catalog API Reference',
  },
  {
    title: 'ECGrid MCP',
    description: 'Connect any MCP-compatible AI tool directly to your ECGrid account. Natural language access to ECGrid Connectivity, GPA DataSync, and Translation services: one connection, every product.',
    bullets: [
      'Connectivity, GPA DataSync, and Translation tools · mcp.ecgrid.io',
      'Interactive UI components in Claude Desktop and Claude.ai',
    ],
    to: '/docs/mcp/overview',
    linkLabel: 'MCP Reference',
  },
];

function Apis(): ReactNode {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)}>
      <div className="container">
        <Eyebrow>The reference</Eyebrow>
        <Heading as="h2" className={clsx(styles.sectionTitle, styles.sectionTitleWide)}>
          APIs across every plane. <em>One programmable infrastructure.</em>
        </Heading>
        <div className={styles.apiGrid}>
          {apiCards.map((c) => (
            <SmartLink key={c.title} to={c.to} href={c.href} className={clsx(styles.card, styles.surfaceCard, styles.apiCard)}>
              <Heading as="h3" className={styles.apiTitle}>{c.title}</Heading>
              <p className={styles.apiDesc}>{c.description}</p>
              <ul className={styles.apiBullets}>
                {c.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <span className={styles.cardLink}>{c.linkLabel}</span>
            </SmartLink>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Proof (heading as on ecgrid.com; metrics verbatim from the ECGrid brand guide) */
/* ------------------------------------------------------------------ */

const metrics = [
  { value: '400K+', label: 'Trading relationships' },
  { value: '25,000+', label: 'Hosted Endpoints' },
  { value: '25+', label: 'Years in production' },
  { value: '99.996%', label: '2025 network uptime' },
];

function Proof(): ReactNode {
  return (
    <section className={clsx(styles.band, styles.proof)}>
      <div className="container">
        <Heading as="h2" className={styles.proofTitle}>
          Infrastructure-grade reliability.{' '}<br /><em>More than 25 years of proof.</em>
        </Heading>
        <dl className={styles.metrics}>
          {metrics.map((m) => (
            <div key={m.label} className={styles.metric}>
              <dt className={styles.metricValue}>{m.value}</dt>
              <dd className={styles.metricLabel}>{m.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Start here: nav cards + quick links (live text)                       */
/* ------------------------------------------------------------------ */

const navCards = [
  { title: 'Getting Started', description: 'Platform overview, API keys, and quick-start guides', to: '/docs/getting-started/platform-overview' },
  { title: 'Common Operations', description: 'Step-by-step workflows: poll, upload, download, onboard', to: '/docs/common-operations/overview' },
  { title: 'Code Samples', description: 'Six .NET 10 sample projects for REST and SOAP', to: '/docs/code-samples/overview' },
];

const quickLinks = [
  { label: 'Quick Start · REST', to: '/docs/getting-started/quick-start-rest' },
  { label: 'Quick Start · SOAP', to: '/docs/getting-started/quick-start-soap' },
  { label: 'Quick Start · MCP', to: '/docs/mcp/quick-start' },
  { label: 'Authentication & API Keys', to: '/docs/getting-started/authentication' },
  { label: 'Poll Inbound Files', to: '/docs/common-operations/poll-inbound-files' },
  { label: 'Upload EDI Files', to: '/docs/common-operations/upload-a-file' },
  { label: 'Onboard a Trading Partner', to: '/docs/common-operations/onboard-trading-partner' },
  { label: 'Error Codes', to: '/docs/appendix/error-codes' },
];

function StartHere(): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <Eyebrow>Start here</Eyebrow>
        <Heading as="h2" className={styles.sectionTitle}>
          From first call <em>to production.</em>
        </Heading>
        <div className={styles.navGrid}>
          {navCards.map((n, i) => (
            <Link key={n.title} className={clsx(styles.card, styles.surfaceCard, styles.navCard)} to={n.to}>
              <span className={styles.cardIndex}>{`Step ${String(i + 1).padStart(2, '0')}`}</span>
              <strong>{n.title}</strong>
              <span className={styles.navDesc}>{n.description}</span>
            </Link>
          ))}
        </div>
        <Heading as="h3" className={styles.quickHeading}>Quick Links</Heading>
        <div className={styles.quickGrid}>
          {quickLinks.map((l) => (
            <Link key={l.label} to={l.to} className={styles.quickLink}>{l.label}</Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing CTA                                                           */
/* ------------------------------------------------------------------ */

function Closing(): ReactNode {
  return (
    <section className={clsx(styles.band, styles.closing)}>
      <div className={clsx('container', styles.closingInner)}>
        <Heading as="h2" className={styles.closingTitle}>
          Build on <em>25+ years{' '}<br />of production infrastructure.</em>
        </Heading>
        <div className={styles.heroButtons}>
          <Link className={clsx(styles.btn, styles.btnPrimary, styles.btnArrow)} to="/docs/getting-started/platform-overview">
            Get Started
          </Link>
          <a className={clsx(styles.btn, styles.btnGhost)} href="https://developer.ecgrid.com/developer-registration">
            Join a Developer Program
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                  */
/* ------------------------------------------------------------------ */

const SITE_DESCRIPTION =
  'API-first EDI. Connect your application to the entire ECGrid network. REST and SOAP API documentation by Loren Data Corp.';

// Structured data for search and answer engines. The Organization matches
// the one ecgrid.com publishes (name ECGrid, url https://ecgrid.com/).
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://ecgrid.com/#organization',
      name: 'ECGrid',
      url: 'https://ecgrid.com/',
      logo: 'https://api.ecgridos.io/img/favicon-192x192.png',
      parentOrganization: { '@type': 'Organization', name: 'Loren Data Corp.' },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://api.ecgridos.io/#website',
      url: 'https://api.ecgridos.io/',
      name: 'ECGrid Developer Documentation Portal',
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
      publisher: { '@id': 'https://ecgrid.com/#organization' },
    },
  ],
};

export default function Home(): ReactNode {
  return (
    <Layout title="API-first EDI" description={SITE_DESCRIPTION}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Head>
      <Hero />
      <main>
        <Capabilities />
        <Apis />
        <Proof />
        <StartHere />
        <Closing />
      </main>
    </Layout>
  );
}
