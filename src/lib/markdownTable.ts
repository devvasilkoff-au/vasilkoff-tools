export type ColumnAlignment = "left" | "center" | "right";

export const MAX_MARKDOWN_TABLE_ROWS = 100;
export const MAX_MARKDOWN_TABLE_COLUMNS = 30;

function detectDelimiter(value: string): "," | "\t" {
  let inQuotes = false;

  for (const character of value) {
    if (character === '"') {
      inQuotes = !inQuotes;
    } else if (!inQuotes && character === "\t") {
      return "\t";
    } else if (!inQuotes && (character === "\n" || character === "\r")) {
      break;
    }
  }

  return ",";
}

export function parseDelimitedTable(value: string): string[][] {
  if (!value.trim()) {
    return [];
  }

  const delimiter = detectDelimiter(value);
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let index = 0; index < value.length; index += 1) {
    const character = value[index];

    if (character === '"') {
      if (inQuotes && value[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (!inQuotes && character === delimiter) {
      row.push(cell);
      cell = "";
      continue;
    }

    if (!inQuotes && (character === "\n" || character === "\r")) {
      if (character === "\r" && value[index + 1] === "\n") {
        index += 1;
      }
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      continue;
    }

    cell += character;
  }

  row.push(cell);
  rows.push(row);

  while (
    rows.length > 1 &&
    rows[rows.length - 1].every((currentCell) => currentCell === "")
  ) {
    rows.pop();
  }

  const limitedRows = rows.slice(0, MAX_MARKDOWN_TABLE_ROWS);
  const columnCount = Math.min(
    MAX_MARKDOWN_TABLE_COLUMNS,
    Math.max(...limitedRows.map((currentRow) => currentRow.length)),
  );

  return limitedRows.map((currentRow) =>
    Array.from({ length: columnCount }, (_, columnIndex) =>
      (currentRow[columnIndex] ?? "").trim(),
    ),
  );
}

function escapeMarkdownCell(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\|/g, "\\|")
    .replace(/\r?\n|\r/g, "<br>")
    .trim();
}

function alignmentMarker(alignment: ColumnAlignment): string {
  if (alignment === "center") {
    return ":---:";
  }

  if (alignment === "right") {
    return "---:";
  }

  return ":---";
}

export function generateMarkdownTable(
  grid: string[][],
  alignments: ColumnAlignment[],
): string {
  if (grid.length === 0 || grid[0].length === 0) {
    return "";
  }

  const columnCount = grid[0].length;
  const normalizedRows = grid.map((row) =>
    Array.from({ length: columnCount }, (_, index) =>
      escapeMarkdownCell(row[index] ?? ""),
    ),
  );
  const separator = Array.from({ length: columnCount }, (_, index) =>
    alignmentMarker(alignments[index] ?? "left"),
  );
  const allRows = [normalizedRows[0], separator, ...normalizedRows.slice(1)];
  const columnWidths = Array.from({ length: columnCount }, (_, columnIndex) =>
    Math.max(
      3,
      ...allRows.map((row) => (row[columnIndex] ?? "").length),
    ),
  );

  return allRows
    .map(
      (row) =>
        `| ${row
          .map((cell, index) => cell.padEnd(columnWidths[index], " "))
          .join(" | ")} |`,
    )
    .join("\n");
}
