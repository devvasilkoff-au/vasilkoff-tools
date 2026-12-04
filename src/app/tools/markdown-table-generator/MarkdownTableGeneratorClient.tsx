"use client";

import {
  type ClipboardEvent,
  type FormEvent,
  useMemo,
  useState,
} from "react";
import {
  type ColumnAlignment,
  generateMarkdownTable,
  MAX_MARKDOWN_TABLE_COLUMNS,
  MAX_MARKDOWN_TABLE_ROWS,
  parseDelimitedTable,
} from "@/lib/markdownTable";

const initialGrid = [
  ["Name", "Type", "Status"],
  ["Project Alpha", "Web app", "In progress"],
  ["Project Beta", "API", "Complete"],
];

function resizeGrid(grid: string[][], rows: number, columns: number): string[][] {
  return Array.from({ length: rows }, (_, rowIndex) =>
    Array.from(
      { length: columns },
      (_, columnIndex) => grid[rowIndex]?.[columnIndex] ?? "",
    ),
  );
}

function clamp(value: number, minimum: number, maximum: number): number {
  return Math.min(maximum, Math.max(minimum, value));
}

export default function MarkdownTableGeneratorClient() {
  const [grid, setGrid] = useState(initialGrid);
  const [alignments, setAlignments] = useState<ColumnAlignment[]>([
    "left",
    "left",
    "left",
  ]);
  const [pasteInput, setPasteInput] = useState("");
  const [copied, setCopied] = useState(false);
  const markdown = useMemo(
    () => generateMarkdownTable(grid, alignments),
    [grid, alignments],
  );

  const updateDimensions = (rows: number, columns: number) => {
    const nextRows = clamp(rows, 1, MAX_MARKDOWN_TABLE_ROWS);
    const nextColumns = clamp(columns, 1, MAX_MARKDOWN_TABLE_COLUMNS);
    setGrid((currentGrid) =>
      resizeGrid(currentGrid, nextRows, nextColumns),
    );
    setAlignments((currentAlignments) =>
      Array.from(
        { length: nextColumns },
        (_, index) => currentAlignments[index] ?? "left",
      ),
    );
    setCopied(false);
  };

  const updateCell = (rowIndex: number, columnIndex: number, value: string) => {
    setGrid((currentGrid) =>
      currentGrid.map((row, currentRowIndex) =>
        row.map((cell, currentColumnIndex) =>
          currentRowIndex === rowIndex && currentColumnIndex === columnIndex
            ? value
            : cell,
        ),
      ),
    );
    setCopied(false);
  };

  const updateAlignment = (
    columnIndex: number,
    alignment: ColumnAlignment,
  ) => {
    setAlignments((currentAlignments) =>
      currentAlignments.map((currentAlignment, index) =>
        index === columnIndex ? alignment : currentAlignment,
      ),
    );
    setCopied(false);
  };

  const importDelimitedText = (value: string) => {
    const parsedGrid = parseDelimitedTable(value);

    if (parsedGrid.length === 0) {
      return;
    }

    setGrid(parsedGrid);
    setAlignments(
      Array.from({ length: parsedGrid[0].length }, () => "left"),
    );
    setPasteInput(value);
    setCopied(false);
  };

  const handlePaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    const pastedText = event.clipboardData.getData("text");
    event.preventDefault();
    importDelimitedText(pastedText);
  };

  const handlePasteInput = (event: FormEvent<HTMLTextAreaElement>) => {
    setPasteInput(event.currentTarget.value);
  };

  const copyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy Markdown table:", error);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded border border-gray-300 p-4">
        <h2 className="mb-2 text-lg font-semibold">Paste CSV or TSV</h2>
        <p className="mb-3 text-sm text-gray-700">
          Paste data copied from Excel, Google Sheets, or a CSV file. It will be
          imported into the grid automatically.
        </p>
        <textarea
          className="editor-field h-28 w-full rounded border border-gray-300"
          value={pasteInput}
          onInput={handlePasteInput}
          onPaste={handlePaste}
          placeholder={"Name,Type,Status\nProject Alpha,Web app,In progress"}
          aria-label="CSV or TSV data"
        />
        <button
          className="btn-132 mt-3"
          type="button"
          onClick={() => importDelimitedText(pasteInput)}
          disabled={!pasteInput.trim()}
        >
          Import data
        </button>
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-end gap-4">
          <label className="text-sm font-semibold">
            Rows
            <input
              className="mt-1 block w-24 rounded border border-gray-300 p-2"
              type="number"
              min="1"
              max={MAX_MARKDOWN_TABLE_ROWS}
              value={grid.length}
              onChange={(event) =>
                updateDimensions(
                  Number(event.target.value) || 1,
                  grid[0].length,
                )
              }
            />
          </label>
          <label className="text-sm font-semibold">
            Columns
            <input
              className="mt-1 block w-24 rounded border border-gray-300 p-2"
              type="number"
              min="1"
              max={MAX_MARKDOWN_TABLE_COLUMNS}
              value={grid[0].length}
              onChange={(event) =>
                updateDimensions(
                  grid.length,
                  Number(event.target.value) || 1,
                )
              }
            />
          </label>
          <button
            className="btn-132"
            type="button"
            onClick={() => updateDimensions(grid.length + 1, grid[0].length)}
            disabled={grid.length >= MAX_MARKDOWN_TABLE_ROWS}
          >
            Add row
          </button>
          <button
            className="btn-132"
            type="button"
            onClick={() => updateDimensions(grid.length, grid[0].length + 1)}
            disabled={grid[0].length >= MAX_MARKDOWN_TABLE_COLUMNS}
          >
            Add column
          </button>
          <button
            className="btn-132"
            type="button"
            onClick={() =>
              updateDimensions(Math.max(1, grid.length - 1), grid[0].length)
            }
            disabled={grid.length === 1}
          >
            Remove row
          </button>
          <button
            className="btn-132"
            type="button"
            onClick={() =>
              updateDimensions(
                grid.length,
                Math.max(1, grid[0].length - 1),
              )
            }
            disabled={grid[0].length === 1}
          >
            Remove column
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                {alignments.map((alignment, columnIndex) => (
                  <th
                    className="min-w-40 border border-gray-300 p-2"
                    key={columnIndex}
                  >
                    <label className="text-xs font-semibold">
                      Column {columnIndex + 1} alignment
                      <select
                        className="mt-1 block w-full rounded border border-gray-300 p-2"
                        value={alignment}
                        onChange={(event) =>
                          updateAlignment(
                            columnIndex,
                            event.target.value as ColumnAlignment,
                          )
                        }
                      >
                        <option value="left">Left</option>
                        <option value="center">Center</option>
                        <option value="right">Right</option>
                      </select>
                    </label>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {grid.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, columnIndex) => (
                    <td className="border border-gray-300 p-1" key={columnIndex}>
                      <input
                        className="w-full min-w-40 rounded border border-transparent p-2 focus:border-gray-400"
                        value={cell}
                        onInput={(event) =>
                          updateCell(
                            rowIndex,
                            columnIndex,
                            event.currentTarget.value,
                          )
                        }
                        aria-label={`Row ${rowIndex + 1}, column ${columnIndex + 1}`}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-gray-600">
          The first row is used as the table header.
        </p>
      </section>

      <section>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Markdown output</h2>
          <div className="flex items-center gap-3">
            <button className="btn-132" type="button" onClick={copyMarkdown}>
              Copy Markdown
            </button>
            {copied && (
              <span className="text-sm text-green-700" role="status">
                Copied
              </span>
            )}
          </div>
        </div>
        <textarea
          className="editor-field h-56 w-full rounded border border-gray-300 font-mono text-sm"
          value={markdown}
          readOnly
          aria-label="Generated Markdown table"
        />
      </section>
    </div>
  );
}
