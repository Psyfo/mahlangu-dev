import '../styles/globals.css';

import Script from 'next/script';

import UmamiAnalytics from '@/components/UmamiAnalytics';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sipho Omotola Mahlangu',
  url: 'https://mahlangu.dev',
  image: 'https://mahlangu.dev/images/og-card.png',
  description:
    'Senior full stack engineer in Cape Town building event-driven backends and AI-native systems. Founder of Afrogenitor (Pty) Ltd.',
  jobTitle: 'Senior Full Stack Engineer',
  worksFor: {
    '@type': 'Organization',
    name: 'Afrogenitor (Pty) Ltd',
    url: 'https://afrogenitor.com',
    email: 'contact@afrogenitor.com',
    founder: { '@type': 'Person', name: 'Sipho Omotola Mahlangu' },
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Cape Town',
    addressCountry: 'ZA',
  },
  sameAs: [
    'https://www.linkedin.com/in/sipho-mahlangu/',
    'https://github.com/Psyfo',
  ],
  knowsAbout: [
    'AI Engineering',
    'Agentic Systems',
    'LLM Workflows',
    'Retrieval-Augmented Generation',
    'Model Context Protocol',
    'Distributed Systems',
    'Event-Driven Architecture',
    'Microservices',
    'Node.js',
    'NestJS',
    'TypeScript',
    'Kubernetes',
    'Google Cloud Platform',
    'PostgreSQL',
  ],
};

export const metadata = {
  metadataBase: new URL('https://mahlangu.dev'),
  title: 'Sipho Mahlangu · Senior Full Stack Engineer | AI & Distributed Systems',
  description:
    'Senior full stack engineer in Cape Town working on event-driven backends and AI-native systems. Founder of Afrogenitor, a software engineering company taking contract and embedded work.',
  keywords: [
    'Senior Full Stack Engineer',
    'AI Engineer',
    'AI Engineering',
    'Agentic Systems',
    'LLM Workflows',
    'Distributed Systems',
    'Event-Driven Architecture',
    'Microservices',
    'NestJS',
    'Node.js',
    'Kubernetes',
    'Google Cloud',
    'Sipho Omotola Mahlangu',
    'Sipho Mahlangu',
    'mahlangu.dev',
    'Afrogenitor',
  ],
  openGraph: {
    title:
      'Sipho Mahlangu · Senior Full Stack Engineer | AI & Distributed Systems',
    description:
      'Senior full stack engineer in Cape Town. Event-driven backends, AI-native systems, and current projects including BYO Pulse and uVelaphi. Founder of Afrogenitor.',
    url: 'https://mahlangu.dev',
    siteName: 'Sipho Mahlangu',
    images: [
      {
        url: 'https://mahlangu.dev/images/og-card.png',
        width: 1200,
        height: 630,
        alt: '~/mahlangu.dev: Sipho Mahlangu, Senior Full Stack Engineer, AI and Distributed Systems',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Sipho Mahlangu · Senior Full Stack Engineer | AI & Distributed Systems',
    description:
      'Senior full stack engineer in Cape Town. Event-driven backends, AI-native systems, and current projects including BYO Pulse and uVelaphi. Founder of Afrogenitor.',
    images: ['https://mahlangu.dev/images/og-card.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <head>
        <link rel='canonical' href='https://mahlangu.dev' />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Script
          src='https://www.googletagmanager.com/gtag/js?id=G-KZTX3JBNBR'
          strategy='afterInteractive'
        />
        <Script id='google-analytics' strategy='afterInteractive'>
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-KZTX3JBNBR');
          `}
        </Script>
        <UmamiAnalytics />
      </head>
      <body>{children}</body>
    </html>
  );
}
