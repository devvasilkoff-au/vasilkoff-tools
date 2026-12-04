export const BASE_URL = "https://tools.vasilkoff.com";
export const HTML_EXAMPLE = `<h1>Paste your HTML here...</h1>
    <p>As an example, here's a link to <a href="https://example.com">Example Site</a>.</p>
    <ul>
        <li>Item One</li>
        <li>Item Two</li>
        <li>Item Three</li>
    </ul>
`;
export const MD_EXAMPLE = `# Paste your HTML here...

As an example, here's a link to [Example Site](https://example.com).

* Item One
* Item Two
* Item Three
`;
export const hourSettings = {
  workingHours: { start: 9, end: 18 },
  evening: { start: 18, end: 22 },
  morning: { start: 7, end: 9 },
  sleeping: { start: 23, end: 7 }
};
export const TOOLS_LINKS = [
  { title: 'Rich Text to Markdown', link: '/rich-text2md' },
  { title: 'HTML to Markdown', link: '/html2md' },
  { title: 'Markdown to HTML', link: '/md2html' },
  { title: 'Markdown Table Generator', link: '/markdown-table-generator' },
  { title: 'Timezones Availability Viewer', link: '/timezone-availability' },
  { title: "PAD Make", link: "/pad-make" },
];
