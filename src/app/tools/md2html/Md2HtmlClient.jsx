"use client";
import { useEffect, useState } from "react";
import { MD_EXAMPLE } from "@/lib/constants";
import markdownToHtml from "@/lib/markdownToHtml";
import BtnClose from "@/app/_components/BtnClose";

export default function Md2HtmlClient() {
  const [markdownInput, setMarkdownInput] = useState("");
  const [htmlOutput, setHtmlOutput] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState("");

  useEffect(() => {
    const savedInput = localStorage.getItem("mdInput");
    if (savedInput) queueMicrotask(() => setMarkdownInput(savedInput));
  }, []);

  useEffect(() => {
    localStorage.setItem("mdInput", markdownInput);
  }, [markdownInput]);

  const convertToHtml = async () => {
    const result = await markdownToHtml(markdownInput);
    setHtmlOutput(result);
    setCopied(false);
  };

  const resetFields = () => {
    setMarkdownInput("");
    setHtmlOutput("");
    setShowPreview(false);
    setCopied(false);
    setUploadedFileName("");
  };

  const copyToClipboard = async () => {
    if (!htmlOutput) return;
    try {
      await navigator.clipboard.writeText(htmlOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const downloadHtml = () => {
    if (!htmlOutput) return;
    const baseName = uploadedFileName
      ? uploadedFileName.replace(/\.md$/i, "")
      : "output";
    const blob = new Blob([htmlOutput], { type: "text/html;charset=utf-8" });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = `${baseName}.html`;
    a.click();
    URL.revokeObjectURL(blobUrl);
  };

  const onFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      setMarkdownInput(text);
      setUploadedFileName(file.name);
      setHtmlOutput("");
      setShowPreview(false);
      setCopied(false);
    } catch (err) {
      console.error("Failed to read file:", err);
    } finally {
      event.target.value = "";
    }
  };

  return (
    <div className="grid gap-4 mt-6 md:grid-cols-2">
      <div className="md:col-span-2 flex flex-wrap items-center gap-3">
        <label className="btn-132 cursor-pointer inline-flex items-center">
          Upload .md file
          <input
            type="file"
            accept=".md,text/markdown,text/plain"
            onChange={onFileUpload}
            className="hidden"
          />
        </label>
        {uploadedFileName && (
          <span className="text-sm text-gray-600">Loaded: {uploadedFileName}</span>
        )}
      </div>

      <div>
        <h2 className="mb-2 font-semibold">Markdown Input</h2>
        <textarea
          className="editor-field w-full h-64 border rounded"
          value={markdownInput}
          onChange={(e) => setMarkdownInput(e.target.value)}
          placeholder={MD_EXAMPLE}
          spellCheck="false"
        />
      </div>
      <div>
        <h2 className="mb-2 font-semibold">HTML Output</h2>
        <textarea
          className="editor-field w-full h-64 border rounded"
          value={htmlOutput}
          readOnly
          placeholder="Your HTML will appear here..."
        />
      </div>

      <div className="md:col-span-2 mt-4 flex flex-wrap gap-3 w-fit justify-center mx-auto items-center">
        <button className="btn-132" onClick={convertToHtml} disabled={!markdownInput} aria-label="Convert Markdown to HTML">
          Convert
        </button>
        <button className="btn-132" onClick={resetFields} disabled={!markdownInput && !htmlOutput} aria-label="Reset form fields">
          Reset
        </button>
        {htmlOutput && (
          <>
            <button className="btn-132" onClick={copyToClipboard} aria-label="Copy HTML output to clipboard">
              Copy HTML
            </button>
            <button className="btn-132" onClick={downloadHtml} aria-label="Download HTML as file">
              Download .html
            </button>
            <button className="btn-132" onClick={() => setShowPreview(!showPreview)} aria-label="Toggle live preview">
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
              <div className="preview" dangerouslySetInnerHTML={{ __html: htmlOutput }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
