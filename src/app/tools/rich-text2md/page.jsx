// src/app/rich-text2md/page.jsx
import Link from "@/components/SiteLink";
import Container from "@/app/_components/Container";
import OtherServicesAndTools from "@/app/_components/OtherServicesAndTools";
import { BASE_URL } from "@/lib/constants";
import { getOgImageUrlByPath } from "@/lib/ogImage";
import { clampMetaDescription, clampSeoTitle } from "@/lib/seo";
import RichText2MdClient from "./RichText2MdClient";

const pageTitle = clampSeoTitle("Rich Text to Markdown Converter | Vasilkoff");
const metaDescription = clampMetaDescription(
  "Convert rich text from Google Docs, Word, or any editor into clean Markdown. Free, private, and instant with no login or uploads.",
);

const faqItems = [
  {
    q: "Is this rich text to Markdown converter free?",
    a: "Yes. The converter is free to use with no account, subscription, or usage limit.",
  },
  {
    q: "Can I paste content from Google Docs or Microsoft Word?",
    a: "Yes. Copy formatted content from Google Docs, Microsoft Word, or another rich text editor and paste it into the input area. The tool converts supported formatting into Markdown.",
  },
  {
    q: "Which formatting is preserved?",
    a: "Common structure such as headings, bold and italic text, links, lists, blockquotes, code, and tables is converted. Page-specific fonts, colors, spacing, and layout styling are intentionally removed.",
  },
  {
    q: "Is my pasted content uploaded or stored?",
    a: "Conversion happens in your browser. The tool does not send your content to a server. Your browser saves the current input locally so it can restore your work on the same device.",
  },
  {
    q: "What is the difference between rich text, HTML, and Markdown?",
    a: "Rich text is visually formatted editor content, usually represented as HTML when copied. Markdown is a simpler plain-text syntax. This tool reads the pasted rich text structure and produces portable Markdown.",
  },
];

const comparisonRows = [
  {
    feature: "Headings",
    richText: "Visual heading styles",
    markdown: "# Heading or ## Heading",
  },
  {
    feature: "Emphasis",
    richText: "Toolbar bold and italic",
    markdown: "**bold** and *italic*",
  },
  {
    feature: "Links",
    richText: "Linked display text",
    markdown: "[display text](https://example.com)",
  },
  {
    feature: "Lists",
    richText: "Bullets and numbering",
    markdown: "- item or 1. item",
  },
  {
    feature: "Storage",
    richText: "Editor-specific document data",
    markdown: "Portable plain-text files",
  },
];

export const metadata = {
  title: pageTitle,
  description: metaDescription,
  alternates: {
    canonical: `${BASE_URL}/rich-text2md`,
  },
  openGraph: {
    title: pageTitle,
    description: metaDescription,
    url: `${BASE_URL}/rich-text2md`,
    type: "website",
    images: [
      {
        url: getOgImageUrlByPath("/rich-text2md"),
        width: 1200,
        height: 630,
        alt: "Rich Text to Markdown Converter Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: metaDescription,
    images: [getOgImageUrlByPath("/rich-text2md")],
  },
};

export default function RichText2MdPage() {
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
      name: "Rich Text to Markdown Converter",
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
      url: `${BASE_URL}/rich-text2md`,
    },
  ];

  return (
    <main>
      <Container className="py-20 no-first-letter-style">
        <h1 className="mb-5 mt-12 text-2xl font-bold">
          Rich Text to Markdown Converter
        </h1>
        <p className="mb-3">
          Convert formatted text from Google Docs, Microsoft Word, Notion, or any
          rich text editor into clean Markdown. Paste your content below and the
          Markdown result appears instantly.
        </p>
        <p className="mb-5 text-sm text-gray-700">
          Free to use. No login or ads. Conversion happens in your browser, so
          your content is not uploaded to Vasilkoff.
        </p>

        <RichText2MdClient />

        <section className="mt-14 max-w-4xl mx-auto space-y-4 text-sm text-gray-700">
          <h2 className="text-xl font-bold">How to convert rich text to Markdown</h2>
          <ol className="list-decimal list-inside pl-2 space-y-2">
            <li>
              <strong>Copy formatted content</strong> from Google Docs, Word,
              Notion, a CMS, or another rich text editor.
            </li>
            <li>
              <strong>Paste it into the Rich Text Input</strong> above. The tool
              reads the underlying formatting and converts it as you type.
            </li>
            <li>
              <strong>Review and copy the Markdown</strong>, or use Preview to
              check how the converted content will render.
            </li>
          </ol>
          <p>
            The converter keeps meaningful document structure while removing
            editor-specific styling that Markdown cannot represent.
          </p>
        </section>

        <section className="mt-14 max-w-4xl mx-auto space-y-4 text-sm text-gray-700">
          <h2 className="text-xl font-bold">Rich text vs. Markdown</h2>
          <p>
            Rich text stores visual formatting behind an editor interface.
            Markdown expresses the same core structure with readable plain-text
            characters, making content easier to move between tools.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-2 pr-4">Content</th>
                  <th className="py-2 pr-4">Rich text</th>
                  <th className="py-2">Markdown</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="border-b align-top">
                    <td className="py-2 pr-4 font-semibold">{row.feature}</td>
                    <td className="py-2 pr-4">{row.richText}</td>
                    <td className="py-2">
                      <code>{row.markdown}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-14 max-w-4xl mx-auto space-y-4 text-sm text-gray-700">
          <h2 className="text-xl font-bold">Why convert documents to Markdown?</h2>
          <p>
            Markdown is portable, version-control friendly, and readable without
            a proprietary editor. It works well for README files, technical
            documentation, static-site content, knowledge bases, and publishing
            workflows where clean structure matters more than document styling.
          </p>
          <ul className="list-disc list-inside pl-2 space-y-2">
            <li>Move drafts from Google Docs or Word into Git-based projects.</li>
            <li>Remove copied fonts, colors, spacing, and other unwanted markup.</li>
            <li>Prepare content for GitHub, Astro, Hugo, Jekyll, or documentation tools.</li>
            <li>Keep source content readable and easy to review in version control.</li>
            <li>Normalize CMS or AI-generated rich text before publishing.</li>
          </ul>
        </section>

        <section className="mt-14 max-w-4xl mx-auto space-y-4 text-sm text-gray-700">
          <h2 className="text-xl font-bold">Frequently asked questions</h2>
          {faqItems.map((item) => (
            <div key={item.q}>
              <h3 className="font-semibold">{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </section>

        <section className="mt-14 max-w-4xl mx-auto space-y-4 text-sm text-gray-700">
          <h2 className="text-xl font-bold">Related conversion tools</h2>
          <ul className="list-disc list-inside pl-2 space-y-2">
            <li>
              <Link href="/html2md" className="underline text-red-900">
                Convert raw HTML to clean Markdown
              </Link>
            </li>
            <li>
              <Link href="/md2html" className="underline text-red-900">
                Convert Markdown back to HTML
              </Link>
            </li>
          </ul>
        </section>

        <OtherServicesAndTools exceptionLink="/rich-text2md" />
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
      />
    </main>
  );
}
