// src/app/pad-make/page.jsx
import Link from "@/components/SiteLink";
import Container from "@/app/_components/Container";
import OtherServicesAndTools from "@/app/_components/OtherServicesAndTools";
import PadGenerator from "./padGenerator";
import { BASE_URL } from "@/lib/constants";
import { getOgImageUrlByPath } from "@/lib/ogImage";
import { clampMetaDescription } from "@/lib/seo";

const title = "Free Online PAD File Generator | Vasilkoff";
const description = clampMetaDescription(
  "Free browser-based PAD file generator. Enter app details, generate valid PAD XML, and self-host it for directory submissions - no install needed."
);
const canonicalUrl = `${BASE_URL}/pad-make`;

const faqItems = [
  {
    q: "Are PAD files still relevant in 2026?",
    a: "Yes. A smaller but active group of software directories still use PAD files to index and update listings automatically.",
  },
  {
    q: "What is the difference between a PAD file and an app store listing?",
    a: "App stores use their own submission systems. PAD files are mainly for independent software directories and download sites.",
  },
  {
    q: "Where should I host my PAD file?",
    a: "Host it on your own domain, for example yoursite.com/pad.xml. Keep the URL stable so directories can poll updates after each release.",
  },
  {
    q: "Do I need to install software to generate a PAD file here?",
    a: "No. This tool is fully browser-based. You can generate and download PAD XML directly from the page.",
  },
  {
    q: "Which directories still accept PAD files?",
    a: "Directories such as Softpedia, SourceForge, MajorGeeks, SnapFiles, Download3k, and Apponic still accept PAD-based submissions.",
  },
];

export const metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    type: "website",
    images: [
      {
        url: getOgImageUrlByPath("/pad-make"),
        width: 1200,
        height: 630,
        alt: "Free online PAD file generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [getOgImageUrlByPath("/pad-make")],
  },
};

export default function PadMakePage() {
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
      name: "PAD File Generator",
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
      description: "Free browser-based PAD file generator and validator.",
    },
  ];

  return (
    <main>
      <Container className="py-20">
        <h1 className="mb-5 mt-12 text-2xl font-bold">
          Free online PAD file generator - create and validate PAD XML instantly
        </h1>
        <p className="mb-3">
          Works in your browser - no download, no installation, and no account required.
          Generate a valid PAD XML file in under two minutes.
        </p>
        <p className="mb-5 text-sm text-gray-700">
          If you distribute software outside major app stores, a PAD file helps keep
          directory listings consistent and up to date.
        </p>
        <p className="mb-5 text-sm text-gray-700">
          Need the full ecosystem update? Read{" "}
          <Link href="https://vasilkoff.com/blog/pad-files-in-2026" className="underline text-red-900">
            PAD Files in 2026
          </Link>{" "}
          for current directory strategy, stable URL rules, and release checklist details.
        </p>
        <p className="mb-5 text-xs text-gray-600">
          Directory workflow notes checked May 21, 2026.
        </p>

        <PadGenerator />

        <section className="mt-14 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-bold">What is a PAD file?</h2>
          <p>
            A <strong>PAD file</strong> (Portable Application Description) is an XML document
            that stores software metadata in a standard format: app name, version, license,
            description, author details, and download URLs.
          </p>
          <p>
            In practice, it works as a structured profile for your software so directories
            can import and refresh listing details with less manual entry.
          </p>
        </section>

        <section className="mt-14 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-bold">How to create a PAD file</h2>
          <ol className="list-decimal list-inside pl-2 space-y-2">
            <li>Enter your company details, app name, version, category, and supported OS.</li>
            <li>Add download, screenshot, and icon URLs.</li>
            <li>Click <strong>Generate XML</strong> and review the output.</li>
            <li>Download the file and host it on your own domain.</li>
          </ol>
          <p>
            You can also read the full format details in the{" "}
            <Link href="/pad-make/pad-specification" className="underline text-red-900">
              PAD specification reference
            </Link>
            .
          </p>
        </section>

        <section className="mt-14 text-sm text-gray-700 max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-bold">PAD ecosystem reality in 2026</h2>
          <p>
            PAD is now a direct-submission workflow. The practical approach is to self-host
            your PAD XML at one stable URL, submit that URL to active directories, and update
            the same XML file for each release.
          </p>
          <p>
            Priority directories (higher visibility):{" "}
            <a href="https://softpedia.com/submit" className="underline" target="_blank" rel="noreferrer">
              Softpedia
            </a>
            ,{" "}
            <a href="https://sourceforge.net" className="underline" target="_blank" rel="noreferrer">
              SourceForge
            </a>
            ,{" "}
            <a href="https://majorgeeks.com" className="underline" target="_blank" rel="noreferrer">
              MajorGeeks
            </a>
            ,{" "}
            <a href="https://snapfiles.com" className="underline" target="_blank" rel="noreferrer">
              SnapFiles
            </a>
            ,{" "}
            <a href="https://download3k.com/submit.php" className="underline" target="_blank" rel="noreferrer">
              Download3k
            </a>
            .
          </p>
          <p>
            Additional PAD-supporting directories include{" "}
            <a href="https://www.apponic.com/submit/" className="underline" target="_blank" rel="noreferrer">
              Apponic
            </a>
            ,{" "}
            <a href="https://softwarelode.com/submitpadfile.php" className="underline" target="_blank" rel="noreferrer">
              Softwarelode
            </a>
            ,{" "}
            <a href="https://www.sooftware.com/submit" className="underline" target="_blank" rel="noreferrer">
              Sooftware
            </a>
            ,{" "}
            <a href="https://files.n5net.com/submit" className="underline" target="_blank" rel="noreferrer">
              N5Net
            </a>
            , and{" "}
            <a href="https://geardownload.com/submit.php" className="underline" target="_blank" rel="noreferrer">
              GearDownload
            </a>
            .
          </p>
          <p>
            Before submitting, make sure the PAD URL does not contain the version number,
            the download URL points to the current binary, and screenshot/icon URLs are live
            over HTTPS. Directories that still poll PAD files usually expect the URL to stay
            fixed while the XML content changes.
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
          <h2 className="text-xl font-bold">Related tools and next steps</h2>
          <ul className="list-disc list-inside pl-2 space-y-2">
            <li>
              <Link href="/md2html" className="underline text-red-900">
                Markdown to HTML converter
              </Link>{" "}
              for release notes and docs.
            </li>
            <li>
              <Link href="/html2md" className="underline text-red-900">
                HTML to Markdown converter
              </Link>{" "}
              for cleaning existing listing content.
            </li>
            <li>
              Need help shipping after distribution? See our{" "}
              <Link href="https://vasilkoff.com/services/web-development" className="underline text-red-900">
                web development service
              </Link>{" "}
              and{" "}
              <Link href="https://vasilkoff.com/services/mobile-apps-development" className="underline text-red-900">
                mobile apps development service
              </Link>
              .
            </li>
          </ul>
        </section>

        <OtherServicesAndTools exceptionLink="/pad-make" />
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
      />
    </main>
  );
}
