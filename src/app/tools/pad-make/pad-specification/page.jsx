import { FaArrowLeft } from "react-icons/fa";
import Container from "@/app/_components/Container";
import PADSpecShell from "./PADSpecShell";

export const metadata = {
  title: "PAD Specification - Vasilkoff",
  description:
    "Complete PAD 4.0 XML specification: field names, data types, validation rules, and technical reference for Portable Application Description files.",
  alternates: { canonical: "https://tools.vasilkoff.com/pad-make/pad-specification" },
  openGraph: {
    title: "PAD Specification - Vasilkoff",
    description:
      "Complete PAD 4.0 technical reference: field structure, validation, and XML rules for Portable Application Description standards.",
    url: "https://tools.vasilkoff.com/pad-make/pad-specification",
    images: [
      {
        url: "https://vasilkoff.com/vasilkoff-cover.webp",
        width: 1200,
        height: 630,
        alt: "Vasilkoff Ltd - AI-enhanced web and mobile development solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PAD Specification - Vasilkoff",
    description:
      "Portable Application Description 4.0 reference with full XML field mapping and validation syntax.",
    images: ["https://vasilkoff.com/vasilkoff-cover.webp"],
  },
};

export default function PADSpecificationPage() {
  return (
    <Container>
        <div className="w-full pt-32 mb-6 cursor-pointer text-red-900 hover:text-blue-700 transition-colors"><a href="/pad-make"> <FaArrowLeft className="inline-block mr-2" />   Go to PAD Make </a></div>
      <article className="py-12 text-gray-900">
        <h1 className="pb-5 text-3xl font-bold text-red-950 sm:text-4xl">
          PAD Specification 4.0
        </h1>
        <p className="text-lg mb-6">
          This page provides a full breakdown of fields defined in the PAD 4.0
          XML schema. It’s based on the official PAD specification used for
          software catalog automation.
        </p>
        <p className="mb-10">
          Each field below includes its XML path, data format, validation rule,
          and description.
        </p>
        <PADSpecShell />
      </article>
    </Container>
  );
}
