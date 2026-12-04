// src/app/lib/markdownToHtml.ts

import { remark } from "remark";
import gfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import remarkHeadingId from "remark-heading-id";

export default async function markdownToHtml(markdown: string) {
  const result = await remark()
    .use(gfm) // Adds GitHub Flavored Markdown support
    .use(remarkHeadingId) // Adds IDs to headings
    .use(remarkRehype) // Converts Markdown to HTML-compatible rehype AST
    .use(rehypeStringify) // Converts the rehype AST to HTML string
    .process(markdown);

  return result.toString();
}


export function cleanTableHtml(html: string): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  doc.querySelectorAll("table").forEach(table => {
    // Remove <colgroup>, <col>
    table.querySelectorAll("colgroup, col").forEach(el => el.remove());

    // Strip unwanted attributes
    const stripAttrs = ["id", "class", "width", "height", "border", "cellspacing", "cellpadding", "align", "valign", "bgcolor"];
    table.querySelectorAll("*").forEach(el => {
      el.removeAttribute("style");
      stripAttrs.forEach(attr => el.removeAttribute(attr));
      [...el.attributes].forEach(attr => {
        if (attr.name.startsWith("data-")) el.removeAttribute(attr.name);
      });
    });

    // Ensure tbody exists
    let tbody = table.querySelector("tbody");
    if (!tbody) {
      tbody = doc.createElement("tbody");
      [...table.children].filter(c => c.tagName === "TR").forEach(tr => tbody!.appendChild(tr));
      table.appendChild(tbody);
    } else {
      [...table.children].filter(c => c.tagName === "TR" && !tbody?.contains(c)).forEach(tr => tbody!.appendChild(tr));
    }

    // Ensure thead exists
    let thead = table.querySelector("thead");
    if ((!thead || thead.children.length === 0) && tbody.children.length > 0) {
      const firstRow = tbody.querySelector("tr");
      if (firstRow) {
        if (!thead) {
          thead = doc.createElement("thead");
          table.insertBefore(thead, tbody);
        }
        [...firstRow.children].forEach(cell => {
          if (cell.tagName === "TD") {
            const th = doc.createElement("th");
            [...cell.attributes].forEach(attr => th.setAttribute(attr.name, attr.value));
            th.innerHTML = cell.innerHTML;
            cell.replaceWith(th);
          }
        });
        thead.appendChild(firstRow);
      }
    }

    // Clean <p>/<span> inside <td>/<th>
    ["p", "span"].forEach(tag =>
      table.querySelectorAll(tag).forEach(el => {
        if (["TD", "TH"].includes(el.parentElement?.tagName || "")) {
          if (!el.textContent?.trim()) el.remove();
          else el.replaceWith(...el.childNodes);
        }
      })
    );

    // Remove empty rows
    table.querySelectorAll("tr").forEach(row => {
      const cells = row.querySelectorAll("td, th");
      const hasContent = [...cells].some(cell => cell.textContent?.trim());
      if (!hasContent) row.remove();
    });
  });

  return doc.body.innerHTML;
}
