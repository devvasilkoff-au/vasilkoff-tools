// src/app/md2html/page.tsx

import Link from "@/components/SiteLink";
import Container from "@/app/_components/Container";
import { BASE_URL } from "@/lib/constants";
import OtherServicesAndTools from "@/app/_components/OtherServicesAndTools";
import Md2HtmlClient from "./Md2HtmlClient";
import { getOgImageUrlByPath } from "@/lib/ogImage";
import { clampMetaDescription, clampSeoTitle } from "@/lib/seo";

const pageTitle = clampSeoTitle("Free Online Markdown to HTML Converter | Vasilkoff");
const metaDescription = clampMetaDescription(
  "Free online markdown to HTML converter. Paste your markdown and get clean HTML instantly. No login, no ads, runs in your browser. Built by Vasilkoff.",
);

const faqItems = [
  {
    q: "Is this Markdown to HTML converter free?",
    a: "Yes, completely free. No account, no subscription, no limits.",
  },
  {
    q: "Does it support GitHub Flavored Markdown (GFM)?",
    a: "Yes. Tables, strikethrough, task lists, and fenced code blocks are all supported.",
  },
  {
    q: "Is my content safe?",
    a: "All conversion happens in your browser. Nothing is sent to a server.",
  },
  {
    q: "Can I convert an entire .md file?",
    a: "Yes. Upload a .md file or paste the full file contents into the input box and convert it instantly.",
  },
  {
    q: "What is the difference between Markdown and HTML?",
    a: "Markdown is a lightweight writing syntax designed to be readable as plain text. HTML is what browsers render. This tool converts one to the other instantly.",
  },
];

const syntaxRows = [
  { element: "Heading 1", markdown: "# Heading", html: "<h1>Heading</h1>" },
  { element: "Heading 2", markdown: "## Heading", html: "<h2>Heading</h2>" },
  { element: "Bold", markdown: "**bold**", html: "<strong>bold</strong>" },
  { element: "Italic", markdown: "*italic*", html: "<em>italic</em>" },
  { element: "Link", markdown: "[text](url)", html: '<a href="url">text</a>' },
  { element: "Image", markdown: "![alt](url)", html: '<img src="url" alt="alt">' },
  { element: "Code", markdown: "`code`", html: "<code>code</code>" },
  { element: "Blockquote", markdown: "> text", html: "<blockquote>text</blockquote>" },
  { element: "Unordered list", markdown: "- item", html: "<ul><li>item</li></ul>" },
  { element: "Horizontal rule", markdown: "---", html: "<hr>" },
];

export const metadata = {
  title: pageTitle,
  description: metaDescription,
  alternates: {
    canonical: `${BASE_URL}/md2html`,
  },
  openGraph: {
    title: pageTitle,
    description: metaDescription,
    url: `${BASE_URL}/md2html`,
    type: "website",
    images: [
      {
        url: getOgImageUrlByPath("/md2html"),
        width: 1200,
        height: 630,
        alt: "Markdown to HTML Conversion Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: metaDescription,
    images: [getOgImageUrlByPath("/md2html")],
  },
};

export default function Md2HtmlPage() {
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
      name: "Markdown to HTML Converter",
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
      url: `${BASE_URL}/md2html`,
    },
  ];

  return (
    <main>
      <Container className="py-20">
        <h1 className="mb-5 mt-12 text-2xl font-bold">Free online Markdown to HTML converter</h1>
        <p className="mb-3">
          Convert Markdown into clean HTML in seconds. Paste text or upload a `.md` file,
          click Convert, and copy or download the output instantly.
        </p>
        <p className="mb-5 text-sm text-gray-700">
          Free to use. No login required. No ads. Runs in your browser so your content stays
          on your device.
        </p>

        <Md2HtmlClient />

        <section className="mt-14 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-bold">How to convert Markdown to HTML</h2>
          <ol className="list-decimal list-inside pl-2 space-y-2">
            <li>
              <strong>Paste your Markdown</strong> into the left input box or upload a `.md` file.
            </li>
            <li>
              <strong>Click Convert</strong> and clean HTML appears in the output panel.
            </li>
            <li>
              <strong>Copy or download</strong> the HTML output for your project.
            </li>
          </ol>
          <p>
            No login required. No file size limits from our side. The converter runs entirely
            in your browser and does not upload or store your content.
          </p>
        </section>

        <section className="mt-14 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-bold">Markdown syntax reference</h2>
          <p>
            Use this quick cheat sheet to understand common Markdown syntax and the HTML it
            produces.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-2 pr-4">Element</th>
                  <th className="py-2 pr-4">Markdown syntax</th>
                  <th className="py-2">HTML output</th>
                </tr>
              </thead>
              <tbody>
                {syntaxRows.map((row) => (
                  <tr key={row.element} className="border-b align-top">
                    <td className="py-2 pr-4">{row.element}</td>
                    <td className="py-2 pr-4">
                      <code>{row.markdown}</code>
                    </td>
                    <td className="py-2">
                      <code>{row.html}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-14 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-bold">When to use a Markdown to HTML converter</h2>
          <ul className="list-disc list-inside pl-2 space-y-2">
            <li>
              <strong>Developers</strong> previewing blog posts or documentation before publishing.
            </li>
            <li>
              <strong>Technical writers</strong> converting README files for web display.
            </li>
            <li>
              <strong>Content creators</strong> moving Markdown notes into CMS platforms that require
              HTML, including WordPress, Webflow, and custom CMSes.
            </li>
            <li>
              <strong>Static site users</strong> working with Hugo, Jekyll, or Astro who need quick
              preview output without running a full build.
            </li>
            <li>
              <strong>AI output cleanup</strong> when tools like ChatGPT return Markdown by default
              and you need HTML ready for publishing.
            </li>
          </ul>
          <p>
            Privacy note: this tool runs entirely in your browser. Your Markdown content is never
            uploaded or stored by Vasilkoff.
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
              <Link href="/html2md" className="underline text-red-900">
                Free online HTML to Markdown converter
              </Link>
            </li>
            <li>
              <Link href="/rich-text2md" className="underline text-red-900">
                Rich text to Markdown converter for docs and CMS content
              </Link>
            </li>
            <li>
              <Link href="https://vasilkoff.com/blog/meta-tags" className="underline text-red-900">
                Meta tags guide for clean HTML publishing
              </Link>
            </li>
          </ul>
        </section>

        <OtherServicesAndTools exceptionLink="/md2html" />
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
      />
    </main>
  );
}
