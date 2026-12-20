import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://syfre.ai'),
  title: {
    default: 'Syfre AI Solutions',
    template: '%s | Syfre',
  },
  description: "Brisbane-based AI consulting and automation specialists. We help businesses leverage artificial intelligence to drive efficiency, growth, and innovation.",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Syfre AI Solutions',
    description: 'Brisbane-based AI consulting and automation specialists. We help businesses leverage artificial intelligence to drive efficiency, growth, and innovation.',
    url: 'https://syfre.ai',
    siteName: 'Syfre AI Solutions',
    type: 'website',
    locale: 'en_AU',
    images: [
      {
        url: 'https://syfre.ai/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Syfre AI Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@syfre_ai',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-Y8T93PQ37E"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-Y8T93PQ37E');
        `}
      </Script>
      <Script id="linkedin-insight" strategy="afterInteractive">
        {`
          window._linkedin_partner_id = "10448924";
          window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
          window._linkedin_data_partner_ids.push(window._linkedin_partner_id);
          (function(l) {
            if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
            window.lintrk.q=[]}
            var s = document.getElementsByTagName("script")[0];
            var b = document.createElement("script");
            b.type = "text/javascript";b.async = true;
            b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
            s.parentNode.insertBefore(b, s);
          })(window.lintrk);
        `}
      </Script>
      <Script id="openai-oaiq" strategy="afterInteractive">
        {`
          (function (w, d, s, u) {
            if (w.oaiq) return;
            var q = function () { q.q.push(arguments); };
            q.q = [];
            w.oaiq = q;
            var js = d.createElement(s);
            js.async = true;
            js.src = u;
            var f = d.getElementsByTagName(s)[0];
            f.parentNode.insertBefore(js, f);
          })(window, document, "script", "https://bzrcdn.openai.com/sdk/oaiq.min.js");
          window.oaiq("init", { pixelId: "K5o9VjiQ5DbEyM2wT1Qb57" });
        `}
      </Script>
      <body
        className={`${sourceSans3.variable} antialiased font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': ['LocalBusiness', 'ProfessionalService', 'Organization'],
                  '@id': 'https://syfre.ai/#organization',
                  name: 'Syfre AI Solutions',
                  url: 'https://syfre.ai',
                  description: 'Brisbane-based AI consulting and automation specialists.',
                  legalName: 'Syfre AI Solutions Pty Ltd',
                  identifier: {
                    '@type': 'PropertyValue',
                    propertyID: 'ABN',
                    value: '94 675 021 351',
                  },
                  telephone: '+61414383094',
                  logo: {
                    '@type': 'ImageObject',
                    url: 'https://syfre.ai/logo.svg',
                  },
                  image: 'https://syfre.ai/og-default.png',
                  contactPoint: {
                    '@type': 'ContactPoint',
                    telephone: '+61414383094',
                    email: 'hello@syfre.ai',
                    contactType: 'sales',
                    url: 'https://syfre.ai/contact',
                  },
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: '52 Prospect Street',
                    addressLocality: 'Fortitude Valley',
                    addressRegion: 'QLD',
                    postalCode: '4006',
                    addressCountry: 'AU',
                  },
                  geo: {
                    '@type': 'GeoCoordinates',
                    latitude: -27.4502,
                    longitude: 153.039,
                  },
                  areaServed: [
                    { '@type': 'City', name: 'Brisbane' },
                    { '@type': 'State', name: 'Queensland' },
                    { '@type': 'Country', name: 'Australia' },
                  ],
                  priceRange: '$$',
                  sameAs: [
                    'https://www.linkedin.com/company/syfreai',
                    'https://x.com/syfre_ai',
                    'https://clutch.co/profile/syfre',
                  ],
                  knowsAbout: [
                    'Artificial Intelligence',
                    'AI Strategy Consulting',
                    'AI Automation',
                    'Agentic AI',
                    'AI Agent Development',
                    'Multi-Agent Systems',
                    'Machine Learning',
                    'Predictive Modelling',
                    'Natural Language Processing',
                    'Retrieval-Augmented Generation',
                    'Business Intelligence',
                    'Data Analytics',
                    'Generative Engine Optimisation',
                    'AI Search Optimisation',
                    'Structured Data',
                    'Workflow Automation',
                    'Intelligent Document Processing',
                    'AI Governance',
                    'QGEA AI Governance Policy',
                    'Foundational AI Risk Assessment (FAIRA)',
                    'Australian AI Ethics Principles',
                    'Queensland Government AI',
                    'Responsible AI',
                    'AI Compliance',
                  ],
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://syfre.ai/#website',
                  url: 'https://syfre.ai',
                  name: 'Syfre AI Solutions',
                  publisher: { '@id': 'https://syfre.ai/#organization' },
                },
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
