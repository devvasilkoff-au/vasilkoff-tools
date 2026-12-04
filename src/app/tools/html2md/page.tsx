// src/app/html2md/page.tsx

import Link from "@/components/SiteLink";
import Container from "@/app/_components/Container";
import OtherServicesAndTools from "@/app/_components/OtherServicesAndTools";
import Html2MdClient from "./Html2MdClient";
import { BASE_URL } from "@/lib/constants";
import { getOgImageUrlByPath } from "@/lib/ogImage";
import { clampMetaDescription, clampSeoTitle } from "@/lib/seo";

const pageTitle = clampSeoTitle("Free Online HTML to Markdown Converter | Vasilkoff");
const metaDescription = clampMetaDescription(
  "Free online HTML to Markdown converter. Paste any HTML and get clean Markdown instantly. No login, no ads, runs entirely in your browser.",
);

const faqItems = [
  {
    q: "Is this HTML to Markdown converter free?",
    a: "Yes, completely free. No account and no limits.",
  },
  {
    q: "Does it handle full HTML pages or just snippets?",
    a: "Both. Paste a full HTML document or a snippet and the tool outputs clean Markdown.",
  },
  {
    q: "Are inline styles and CSS preserved?",
    a: "No. Styles are stripped because Markdown does not support CSS. Structure such as headings, lists, and links is preserved.",
  },
  {
    q: "Is there an HTML to Markdown CLI option?",
    a: "Not in this web tool, but you can use the turndown npm package in a Node.js pipeline for HTML to Markdown CLI workflows.",
  },
  {
    q: "Will HTML tables convert to Markdown?",
    a: "Yes. Standard HTML tables convert to GitHub Flavored Markdown table syntax.",
  },
];

const conversionRows = [
  { html: "<h1>Heading</h1>", md: "# Heading" },
  { html: "<h2>Heading</h2>", md: "## Heading" },
  { html: "<strong>text</strong>", md: "**text**" },
  { html: "<em>text</em>", md: "*text*" },
  { html: '<a href="url">text</a>', md: "[text](url)" },
  { html: '<img src="url" alt="alt">', md: "![alt](url)" },
  { html: "<code>text</code>", md: "`text`" },
  { html: "<pre><code>...</code></pre>", md: "``` ... ```" },
  { html: "<blockquote>text</blockquote>", md: "> text" },
  { html: "<ul><li>item</li></ul>", md: "- item" },
  { html: "<ol><li>item</li></ol>", md: "1. item" },
  { html: "<hr>", md: "---" },
];

export const metadata = {
  title: pageTitle,
  description: metaDescription,
  alternates: {
    canonical: `${BASE_URL}/html2md`,
  },
  openGraph: {
    title: pageTitle,
    description: metaDescription,
    url: `${BASE_URL}/html2md`,
    type: "website",
    images: [
      {
        url: getOgImageUrlByPath("/html2md"),
        width: 1200,
        height: 630,
        alt: "HTML to Markdown Tool Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: metaDescription,
    images: [getOgImageUrlByPath("/html2md")],
  },
};

export default function Html2MdPage() {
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
      name: "HTML to Markdown Converter",
      applicationCategory: "DeveloperApplication",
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
      url: `${BASE_URL}/html2md`,
    },
  ];

  return (
    <main>
      <Container className="py-20">
        <h1 className="mb-5 mt-12 text-2xl font-bold">Free online HTML to Markdown converter</h1>
        <p className="mb-3">
          This free online HTML to Markdown converter turns any HTML into clean, readable
          Markdown instantly. Paste your HTML on the left, click Convert, and copy the
          Markdown output on the right.
        </p>
        <p className="mb-5 text-sm text-gray-700">
          No login, no ads, and your content never leaves your browser.
        </p>

        <Html2MdClient />

        <section className="mt-14 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-bold">How to convert HTML to Markdown</h2>
          <ol className="list-decimal list-inside pl-2 space-y-2">
            <li>
              <strong>Paste your HTML</strong> into the left input box, full pages or snippets.
            </li>
            <li>
              <strong>Click Convert</strong> and clean Markdown appears instantly on the right.
            </li>
            <li>
              <strong>Copy or download</strong> the Markdown output for docs, blogs, or repos.
            </li>
          </ol>
          <p>Runs entirely in your browser. Nothing is sent to a server.</p>
        </section>

        <section className="mt-14 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-bold">HTML to Markdown conversion reference</h2>
          <p>
            Use this HTML tag to Markdown cheat sheet for quick checks while you convert content.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-2 pr-4">HTML tag</th>
                  <th className="py-2">Markdown equivalent</th>
                </tr>
              </thead>
              <tbody>
                {conversionRows.map((row) => (
                  <tr key={row.html} className="border-b align-top">
                    <td className="py-2 pr-4">
                      <code>{row.html}</code>
                    </td>
                    <td className="py-2">
                      <code>{row.md}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-14 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-bold">When to use an HTML to Markdown converter</h2>
          <ul className="list-disc list-inside pl-2 space-y-2">
            <li>
              <strong>Migrating a CMS</strong> from platforms like WordPress or Webflow to a static
              site stack such as Hugo, Astro, or Jekyll.
            </li>
            <li>
              <strong>Writing docs in Git</strong> by converting legacy HTML documentation into
              Markdown for READMEs and repos.
            </li>
            <li>
              <strong>Cleaning scraped content</strong> by stripping raw tags and keeping readable
              Markdown structure.
            </li>
            <li>
              <strong>Email template editing</strong> where HTML sources are easier to maintain as
              Markdown in version control.
            </li>
            <li>
              <strong>LLM prompt preparation</strong> when you need to convert HTML-heavy pages into
              cleaner context for tools like ChatGPT or Claude.
            </li>
            <li>
              <strong>Notion and Obsidian import</strong> where Markdown is the preferred editable
              format.
            </li>
          </ul>
          <p>
            Privacy note: conversion runs in your browser. Your HTML is never uploaded or stored.
          </p>
        </section>

        <section className="mt-14 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-bold">Frequently asked questions</h2>
          {faqItems.map((item) => (
            <div key={item.q}>
              <h3 className="font-semibold">{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </section>

        <section className="mt-14 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-bold">Related conversion tools</h2>
          <ul className="list-disc list-inside pl-2 space-y-2">
            <li>
              <Link href="/md2html" className="underline text-red-900">
                Need the reverse? Try our free Markdown to HTML converter
              </Link>
            </li>
            <li>
              <Link href="/rich-text2md" className="underline text-red-900">
                Working with rich text editors? Use the Rich Text to Markdown tool
              </Link>
            </li>
          </ul>
        </section>

        <OtherServicesAndTools exceptionLink="/html2md" />
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
      />
    </main>
  );
}
