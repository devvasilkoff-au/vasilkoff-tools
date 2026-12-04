
import Link from "@/components/SiteLink";
import Container from "@/app/_components/Container";
import OtherServicesAndTools from "@/app/_components/OtherServicesAndTools";
import { BASE_URL } from "@/lib/constants";
import { getOgImageUrlByPath } from "@/lib/ogImage";
import { clampMetaDescription, clampSeoTitle } from "@/lib/seo";
import MarkdownTableGeneratorClient from "./MarkdownTableGeneratorClient";

const title = clampSeoTitle("Markdown Table Generator | Free Online Tool");
const description = clampMetaDescription(
  "Create Markdown tables online with an editable grid. Paste CSV, TSV, Excel, or Google Sheets data, set column alignment, and copy clean Markdown.",
);
const canonicalUrl = `${BASE_URL}/markdown-table-generator`;

const faqItems = [
  {
    q: "Does GitHub support Markdown tables?",
    a: "Yes. GitHub Flavored Markdown supports tables in README files, issues, pull requests, discussions, and wiki pages. Include a header row and a separator row for the table to render.",
  },
  {
    q: "How do I align columns in a Markdown table?",
    a: "Add colons to the separator row. Use :--- for left alignment, :---: for center alignment, and ---: for right alignment. The alignment controls in this tool add those markers automatically.",
  },
  {
    q: "What is the maximum table size?",
    a: "This generator supports up to 100 rows and 30 columns. The limit keeps the editable browser grid responsive while covering typical documentation and README tables.",
  },
  {
    q: "Can I paste a table from Excel or Google Sheets?",
    a: "Yes. Copy cells from Excel or Google Sheets and paste them into the CSV or TSV input. Spreadsheet data is normally copied as tab-separated values, which the tool detects automatically.",
  },
  {
    q: "Can I convert CSV to a Markdown table?",
    a: "Yes. Paste comma-separated CSV data into the import box. Quoted commas, escaped quotes, and multiline quoted values are supported.",
  },
];

export const metadata = {
  title,
  description,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    type: "website",
    images: [
      {
        url: getOgImageUrlByPath("/markdown-table-generator"),
        width: 1200,
        height: 630,
        alt: "Markdown Table Generator Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [getOgImageUrlByPath("/markdown-table-generator")],
  },
};

export default function MarkdownTableGeneratorPage() {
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
      name: "Markdown Table Generator",
      description,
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
      url: canonicalUrl,
    },
  ];

  return (
    <main>
      <Container className="py-20 no-first-letter-style">
        <h1 className="mb-5 mt-12 text-2xl font-bold">
          Markdown Table Generator
        </h1>
        <p className="mb-3">
          Create a Markdown table online with an editable grid and live output.
          Add rows and columns, choose alignment, or paste CSV and spreadsheet
          data to convert it into Markdown instantly.
        </p>
        <p className="mb-6 text-sm text-gray-700">
          Free to use with no login or uploads. Your table stays in your browser.
        </p>

        <MarkdownTableGeneratorClient />

        <section className="mt-14 max-w-4xl mx-auto space-y-4 text-sm text-gray-700">
          <h2 className="text-xl font-bold">How to create a Markdown table</h2>
          <p>
            A Markdown table uses pipe characters (<code>|</code>) to separate
            columns. The first line contains the headers, and the second line
            uses at least three hyphens per column to define the table:
          </p>
          <pre className="overflow-x-auto rounded bg-gray-100 p-4 text-xs text-gray-900">
            <code>{`| Name | Status |
| :--- | ---: |
| Project Alpha | In progress |
| Project Beta | Complete |`}</code>
          </pre>
          <p>
            Colons in the separator row control alignment. Use{" "}
            <code>:---</code> for left, <code>:---:</code> for center, and{" "}
            <code>---:</code> for right alignment. This Markdown table maker
            writes the separator syntax for you as alignment options change.
          </p>
        </section>

        <section className="mt-14 max-w-4xl mx-auto space-y-4 text-sm text-gray-700">
          <h2 className="text-xl font-bold">Use cases</h2>
          <ul className="list-disc list-inside pl-2 space-y-2">
            <li>
              <strong>README files:</strong> document options, compatibility,
              release status, or project contributors.
            </li>
            <li>
              <strong>GitHub wikis:</strong> organize reference information
              without writing HTML table markup.
            </li>
            <li>
              <strong>Documentation sites:</strong> create portable tables for
              Docusaurus, Astro, Hugo, Jekyll, and other Markdown-based systems.
            </li>
            <li>
              <strong>Blog posts with data:</strong> present comparisons,
              pricing, schedules, or research in a readable format.
            </li>
            <li>
              <strong>CSV to Markdown:</strong> convert exported reports or
              spreadsheet ranges into a table ready for version control.
            </li>
          </ul>
        </section>

        <section className="mt-14 max-w-4xl mx-auto space-y-4 text-sm text-gray-700">
          <h2 className="text-xl font-bold">Markdown table syntax reference</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-2 pr-4">Syntax</th>
                  <th className="py-2 pr-4">Meaning</th>
                  <th className="py-2">Example</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2 pr-4"><code>|</code></td>
                  <td className="py-2 pr-4">Separates columns</td>
                  <td className="py-2"><code>| Name | Status |</code></td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 pr-4"><code>---</code></td>
                  <td className="py-2 pr-4">Required header separator</td>
                  <td className="py-2"><code>| --- | --- |</code></td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 pr-4"><code>:---</code></td>
                  <td className="py-2 pr-4">Left-aligned column</td>
                  <td className="py-2"><code>| :--- |</code></td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 pr-4"><code>:---:</code></td>
                  <td className="py-2 pr-4">Centered column</td>
                  <td className="py-2"><code>| :---: |</code></td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 pr-4"><code>---:</code></td>
                  <td className="py-2 pr-4">Right-aligned column</td>
                  <td className="py-2"><code>| ---: |</code></td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 pr-4"><code>\|</code></td>
                  <td className="py-2 pr-4">Escaped pipe inside a cell</td>
                  <td className="py-2"><code>Research \| Design</code></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Markdown tables do not support merged cells or multiple header rows
            consistently. Use HTML when a document needs more complex table
            structure.
          </p>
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
          <h2 className="text-xl font-bold">Related Markdown tools</h2>
          <ul className="list-disc list-inside pl-2 space-y-2">
            <li>
              <Link href="/rich-text2md" className="underline text-red-900">
                Convert rich text from Google Docs or Word to Markdown
              </Link>
            </li>
            <li>
              <Link href="/md2html" className="underline text-red-900">
                Convert Markdown to HTML
              </Link>
            </li>
            <li>
              <Link href="/html2md" className="underline text-red-900">
                Convert HTML to Markdown
              </Link>
            </li>
          </ul>
        </section>

        <OtherServicesAndTools exceptionLink="/markdown-table-generator" />
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
      />
    </main>
  );
}
