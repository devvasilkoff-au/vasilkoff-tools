"use client";
import React, { useState, useEffect, useRef } from 'react';
import BtnClose from '@/app/_components/BtnClose';
import TurndownService from 'turndown';
import { gfm } from "turndown-plugin-gfm";
import markdownToHtml, { cleanTableHtml } from '@/lib/markdownToHtml';

export default function RichText2MdClient() {

    const turndownService = new TurndownService({
        headingStyle: "atx",
        bulletListMarker: "-",
    });

    turndownService.use(gfm);

    const [markdownOutput, setMarkdownOutput] = useState('');
    const [showPreview, setShowPreview] = useState(false);
    const [htmlPreview, setHtmlPreview] = useState('');
    const editableDivRef = useRef(null);

    const saveContent = () => {
        if (editableDivRef.current) {
            localStorage.setItem("rtInput", editableDivRef.current.innerHTML);
        }
    };

    const copyToClipboard = async () => {
        if (markdownOutput) {
            try {
                await navigator.clipboard.writeText(markdownOutput);
                alert('Markdown copied to clipboard!');
            } catch (err) {
                console.error('Failed to copy:', err);
            }
        }
    };

    const convertToMarkdown = () => {
        if (editableDivRef.current) {
            const html = cleanTableHtml(editableDivRef.current.innerHTML);
            const md = turndownService.turndown(html);
            setMarkdownOutput(md);
            saveContent();
        }
    };

    const resetFields = () => {
        if (editableDivRef.current) {
            editableDivRef.current.innerHTML = "";
            setMarkdownOutput("");
        }
    };

    useEffect(() => {
        const savedInput = localStorage.getItem("rtInput");
        if (savedInput && editableDivRef.current) {
            editableDivRef.current.innerHTML = savedInput;
            convertToMarkdown();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (showPreview && markdownOutput) {
            markdownToHtml(markdownOutput).then(setHtmlPreview);
        }
    }, [showPreview, markdownOutput]);

    return (
        <>
            <div className="grid gap-4 md:grid-cols-2">
                <div>
                    <h2 className="mb-2 text-lg font-semibold">Rich Text Input</h2>
                    <div
                        contentEditable
                        suppressContentEditableWarning
                        ref={editableDivRef}
                        className="editor-field w-full h-64 border border-gray-300 rounded shadow-sm overflow-auto focus:outline-none focus:ring focus:border-blue-300"
                        onInput={convertToMarkdown}
                        placeholder="Paste rich text here..."
                    />
                </div>
                <div>
                    <h2 className="mb-2 text-lg font-semibold">Markdown Output</h2>
                    <textarea
                        className="editor-field w-full border border-gray-300 rounded shadow-sm overflow-auto h-64"
                        value={markdownOutput}
                        readOnly
                        placeholder="Your Markdown will appear here..."
                    />
                </div>
            </div>

            <div className="mt-4 flex justify-center gap-4">
                <button className="btn-132" onClick={convertToMarkdown} aria-label="Convert rich text to Markdown">Convert</button>
                <button className="btn-132" onClick={resetFields} aria-label="Reset form fields">Reset</button>

                {markdownOutput && (
                    <>
                        <button className="btn-132" onClick={copyToClipboard} aria-label="Copy Markdown output to clipboard">
                            Copy
                        </button>
                        <button className="btn-132" onClick={() => setShowPreview(!showPreview)} aria-label="Toggle live preview">Preview</button>
                    </>
                )}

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
