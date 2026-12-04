"use client";
import BtnClose from "@/app/_components/BtnClose";
import TurndownService from "turndown";
import { HTML_EXAMPLE } from "@/lib/constants";
import { useEffect, useState } from "react";
import { gfm } from "turndown-plugin-gfm";
import markdownToHtml from "@/lib/markdownToHtml";

export default function Html2MdClient() {
  const [htmlInput, setHtmlInput] = useState("");
  const [markdownOutput, setMarkdownOutput] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [htmlPreview, setHtmlPreview] = useState("");
  const [copied, setCopied] = useState(false);

  const turndownService = new TurndownService({
    headingStyle: "atx",
    bulletListMarker: "-",
  });

  turndownService.use(gfm);

  const convertToMarkdown = () => {
    const markdown = turndownService.turndown(htmlInput);
    setMarkdownOutput(markdown);
    setCopied(false);
  };

  const resetFields = () => {
    setHtmlInput("");
    setMarkdownOutput("");
    setShowPreview(false);
    setHtmlPreview("");
    setCopied(false);
  };

  const copyToClipboard = async () => {
    if (!markdownOutput) return;
    try {
      await navigator.clipboard.writeText(markdownOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const downloadMarkdown = () => {
    if (!markdownOutput) return;
    const blob = new Blob([markdownOutput], { type: "text/markdown;charset=utf-8" });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = "output.md";
    a.click();
    URL.revokeObjectURL(blobUrl);
  };

  const togglePreview = () => setShowPreview(!showPreview);

  useEffect(() => {
    const savedHtmlInput = localStorage.getItem("htmlInput");
    if (savedHtmlInput) {
      queueMicrotask(() => setHtmlInput(savedHtmlInput));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("htmlInput", htmlInput);
  }, [htmlInput]);

  useEffect(() => {
    if (showPreview && markdownOutput) {
      markdownToHtml(markdownOutput).then(setHtmlPreview);
    }
  }, [showPreview, markdownOutput]);

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <h2 className="mb-2 font-semibold">HTML Input</h2>
          <textarea
            className="editor-field w-full h-64 border rounded"
            value={htmlInput}
            onChange={(e) => setHtmlInput(e.target.value)}
            placeholder={HTML_EXAMPLE}
            spellCheck="false"
          />
        </div>
        <div>
          <h2 className="mb-2 font-semibold">Markdown Output</h2>
          <textarea
            className="editor-field w-full h-64 border rounded"
            value={markdownOutput}
            readOnly
            placeholder="Your Markdown will appear here..."
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3 w-fit justify-center mx-auto items-center">
        <button className="btn-132" onClick={convertToMarkdown} disabled={!htmlInput} aria-label="Convert HTML to Markdown">
          Convert
        </button>
        <button className="btn-132" onClick={resetFields} disabled={!htmlInput && !markdownOutput} aria-label="Reset form fields">
          Reset
        </button>
        {markdownOutput && (
          <>
            <button className="btn-132" onClick={copyToClipboard} aria-label="Copy Markdown output to clipboard">
              Copy Markdown
            </button>
            <button className="btn-132" onClick={downloadMarkdown} aria-label="Download Markdown as file">
              Download .md
            </button>
            <button className="btn-132" onClick={togglePreview} aria-label="Toggle live preview">
              Live preview
            </button>
          </>
        )}
        {copied && <span className="text-sm text-green-700">Copied</span>}
      </div>

      {showPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative w-full max-w-3xl h-[80vh] p-5 overflow-hidden bg-white rounded-lg">
            <BtnClose onClose={() => setShowPreview(false)} className="absolute top-0 right-0 m-4" />
            <div className="overflow-auto h-full mt-10">
              <div className="preview" dangerouslySetInnerHTML={{ __html: htmlPreview }} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
