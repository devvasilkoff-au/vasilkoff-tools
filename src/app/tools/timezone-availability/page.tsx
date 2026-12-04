// src/app/timezone-availability/page.tsx

import Link from "@/components/SiteLink";
import Container from '@/app/_components/Container';
import OtherServicesAndTools from '@/app/_components/OtherServicesAndTools';
import Legend from '@/app/_components/timezones/Legend';
import { BASE_URL, hourSettings } from "@/lib/constants";
import type { HourSettings } from "@/interfaces/types";
import ResponsiveTimeTable from '@/app/_components/timezones/ResponsiveTimeTable';
import InstructionSection from '@/app/_components/timezones/InstructionSection'
import { getOgImageUrlByPath } from "@/lib/ogImage";

const metaDescription =
  "Free online tool for distributed teams. Add multiple time zones, visualize working hour overlap, and find the best meeting windows with a shareable link.";

const faqItems = [
  {
    q: "How do I find overlapping working hours across time zones?",
    a: "Add each team member's time zone. The table color-codes morning, working, evening, and sleeping hours so overlap windows are visible immediately.",
  },
  {
    q: "Can I share the time zone table with my team?",
    a: "Yes. Use the share-link button to copy a URL that recreates your exact selected time zones.",
  },
  {
    q: "What's the difference between this and one-off meeting schedulers?",
    a: "This tool focuses on ongoing team availability patterns for distributed work, not only single meeting booking workflows.",
  },
  {
    q: "Does the planner account for daylight saving time?",
    a: "Yes. Time zones are resolved using current regional rules, including daylight saving time where applicable.",
  },
];

export const metadata = {
  title: "Team Timezone Availability Planner | Vasilkoff",
  description: metaDescription,
  metadataBase: new URL(BASE_URL),
  alternates: { canonical: "/timezone-availability" },
  openGraph: {
    title: "Team Timezone Availability Planner | Vasilkoff",
    description: metaDescription,
    url: `${BASE_URL}/timezone-availability`,
    type: "website",
    images: [
      {
        url: getOgImageUrlByPath("/timezone-availability"),
        width: 1200,
        height: 630,
        alt: "Team timezone availability planner for working hour overlap",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Team Timezone Availability Planner | Vasilkoff",
    description: metaDescription,
    images: [getOgImageUrlByPath("/timezone-availability")],
  },
  creator: "Maksym Vasylkov",
  publisher: "Vasilkoff Ltd",
};

const TimezoneAvailabilityPage = () => {
    const ldJson = [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Team Timezone Availability Planner",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        isAccessibleForFree: true,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5",
          reviewCount: "1",
          bestRating: "5",
          worstRating: "1",
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        url: `${BASE_URL}/timezone-availability`,
        description:
          "Free online planner to visualize working hour overlap for distributed teams.",
      },
    ];

    return (
        <main>
            <Container className="py-20 no-first-letter-style space-y-6">
                <h1 className="mb-5 text-2xl font-bold">Team timezone availability planner - visualize working hour overlap</h1>
                <p className="mb-5 text-xl">
                  Working with a distributed team across multiple time zones? This free online planner shows
                  exactly when your team&apos;s working hours overlap, so you can schedule collaboration without
                  guesswork. Add as many time zones as needed and share the result with a link.
                </p>

                <hr />
                <InstructionSection />
                <hr />
                <div id='web-app-container'>
                    <ResponsiveTimeTable />
                </div>

                <Legend hourSettings={hourSettings as HourSettings} />

                <section className="mt-12 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
                  <h2 className="text-xl font-bold">Built for distributed and remote teams</h2>
                  <p>
                    This tool is designed for ongoing team coordination, not only one-off meeting booking.
                  </p>
                  <ul className="list-disc list-inside pl-2 space-y-2">
                    <li>
                      <strong>Outstaffing clients</strong> managing engineers across Cyprus, Eastern Europe,
                      and Australia who need predictable collaboration windows.
                    </li>
                    <li>
                      <strong>Remote-first companies</strong> scheduling standups across three or more time zones.
                    </li>
                    <li>
                      <strong>Freelancers and agencies</strong> sharing available windows with clients without
                      long email chains.
                    </li>
                    <li>
                      <strong>Recruiting teams</strong> checking candidate time-zone fit before making offers.
                    </li>
                  </ul>
                  <p>
                    Running a distributed delivery model? See our{" "}
                    <Link href="https://vasilkoff.com/services" className="underline text-red-900">
                      services page
                    </Link>{" "}
                    and the plain comparison of{" "}
                    <Link href="https://vasilkoff.com/blog/outsourcing-vs-outstaffing" className="underline text-red-900">
                      outsourcing vs outstaffing
                    </Link>
                    .
                  </p>
                </section>

                <section className="mt-12 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
                  <h2 className="text-xl font-bold">When should you use a team timezone planner?</h2>
                  <ul className="list-disc list-inside pl-2 space-y-2">
                    <li>Before onboarding distributed engineers.</li>
                    <li>When designing recurring standup or handoff windows.</li>
                    <li>When balancing support or on-call coverage across regions.</li>
                    <li>When validating overlap risk during hiring and team scaling.</li>
                  </ul>
                </section>

                <section className="mt-12 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
                  <h2 className="text-xl font-bold">Related tools for distributed teams</h2>
                  <ul className="list-disc list-inside pl-2 space-y-2">
                    <li>
                      <Link href="/pad-make" className="underline text-red-900">
                        PAD file generator
                      </Link>{" "}
                      for software distribution metadata.
                    </li>
                    <li>
                      <Link href="/md2html" className="underline text-red-900">
                        Markdown to HTML converter
                      </Link>{" "}
                      for release notes and documentation pages.
                    </li>
                  </ul>
                </section>

                <section className="mt-12 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
                  <h2 className="text-xl font-bold">Frequently asked questions</h2>
                  {faqItems.map((item) => (
                    <div key={item.q}>
                      <h3 className="font-semibold">{item.q}</h3>
                      <p>{item.a}</p>
                    </div>
                  ))}
                </section>

                <OtherServicesAndTools exceptionLink="/timezone-availability" />
            </Container>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
            />
        </main>
    );
}

export default TimezoneAvailabilityPage;
