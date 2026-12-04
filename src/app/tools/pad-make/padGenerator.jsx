"use client";
import { useState, useRef, useMemo } from "react";

/**
 * ========= PAD 4.0 regex (JS-safe) =========
 * Notes:
 * - JS regex has no \Z -> use ^…$
 * - These are the specific fields we collect on this simple generator.
 * - OS + Category are enforced through selects; regexes are kept as a guard.
 */
const padRegex = {
  Company_Name: /^[^\t<]{2,40}$/, // 2–40 chars, no tab "<"
  Company_WebSite_URL: /^(https?:\/\/).{2,120}$/i, // http(s) + 2–120 chars
  Contact_Email: /^.{2,30}\@.{2,63}\..{2,20}$/, // length-format from spec
  Program_Name: /^[^\t<]{1,40}$/, // 1–40 chars, no tab "<"
  Program_Version: /^[A-Za-z0-9_.-]{1,15}$/, // allowed ._-
  Char_Desc_450: /^[^<\t\n\r]{1,450}$/, // 1–450 chars, no HTML, single line
  Primary_Download_URL: /^(https?|ftp):\/\/.{2,120}\.(air|apk|app|bin|com|exe|dmg|hqx|gz|gzip|jar|msi|rar|sea|sh|sis|sit|sitx|tar|taz|tgx|tgz|uu|z|zip)$/i,
  Application_Screenshot_URL: /^(https?:\/\/).{2,120}\.(gif|jpg|png)$/i,
  Application_Icon_URL: /^(https?:\/\/).{2,120}\.(gif|jpg|png)$/i,
  // Guards if someone bypasses the select (should always pass with our UI):
  Program_OS_Support: new RegExp(
    '^((Android|BlackBerry|Handheld\\/Mobile Other|iPhone|iPad|iPod|iTouch|Java|Linux|Linux Console|Linux Gnome|Linux GPL|Linux Open Source|Mac OS X|Mac Other|MS-DOS|Netware|OpenVMS|Palm|Pocket PC|Symbian|Unix|Win2000|Win7 x32|Win7 x64|Win98|WinMobile|WinOther|WinServer|WinVista|WinVista x64|WinXP|Windows 8|Windows Phone 7|Windows Phone 8|Windows RT|Other|Not Applicable)([, ]*)+)+$'
  ),
  Program_Category_Class: new RegExp(
    '^(Audio & Multimedia::Audio Encoders\\/Decoders|Audio & Multimedia::Audio File Players|Audio & Multimedia::Audio File Recorders|Audio & Multimedia::CD Burners|Audio & Multimedia::CD Players|Audio & Multimedia::Multimedia Creation Tools|Audio & Multimedia::Music Composers|Audio & Multimedia::Other|Audio & Multimedia::Presentation Tools|Audio & Multimedia::Rippers & Converters|Audio & Multimedia::Speech|Audio & Multimedia::Video Tools|Business::Accounting & Finance|Business::Calculators & Converters|Business::Databases & Tools|Business::Helpdesk & Remote PC|Business::Inventory & Barcoding|Business::Investment Tools|Business::Math & Scientific Tools|Business::Office Suites & Tools|Business::Other|Business::PIMS & Calendars|Business::Project Management|Business::Vertical Market Apps|Communications::Chat & Instant Messaging|Communications::Dial Up & Connection Tools|Communications::E-Mail Clients|Communications::E-Mail List Management|Communications::Fax Tools|Communications::Newsgroup Clients|Communications::Other Comms Tools|Communications::Other E-Mail Tools|Communications::Pager Tools|Communications::Telephony|Communications::Web\\/Video Cams|Desktop::Clocks & Alarms|Desktop::Cursors & Fonts|Desktop::Icons|Desktop::Other|Desktop::Screen Savers: Art|Desktop::Screen Savers: Cartoons|Desktop::Screen Savers: Nature|Desktop::Screen Savers: Other|Desktop::Screen Savers: People|Desktop::Screen Savers: Science|Desktop::Screen Savers: Seasonal|Desktop::Screen Savers: Vehicles|Desktop::Themes & Wallpaper|Development::Active X|Development::Basic, VB, VB DotNet|Development::C \\/ C\\+\\+ \\/ C#|Development::Compilers & Interpreters|Development::Components & Libraries|Development::Debugging|Development::Delphi|Development::Help Tools|Development::Install & Setup|Development::Management & Distribution|Development::Other|Development::Source Editors|Education::Computer|Education::Dictionaries|Education::Geography|Education::Kids|Education::Languages|Education::Mathematics|Education::Other|Education::Reference Tools|Education::Science|Education::Teaching & Training Tools|Games & Entertainment::Action|Games & Entertainment::Adventure & Roleplay|Games & Entertainment::Arcade|Games & Entertainment::Board|Games & Entertainment::Card|Games & Entertainment::Casino & Gambling|Games & Entertainment::Kids|Games & Entertainment::Online Gaming|Games & Entertainment::Other|Games & Entertainment::Puzzle & Word Games|Games & Entertainment::Simulation|Games & Entertainment::Sports|Games & Entertainment::Strategy & War Games|Games & Entertainment::Tools & Editors|Graphic Apps::Animation Tools|Graphic Apps::CAD|Graphic Apps::Converters & Optimizers|Graphic Apps::Editors|Graphic Apps::Font Tools|Graphic Apps::Gallery & Cataloging Tools|Graphic Apps::Icon Tools|Graphic Apps::Other|Graphic Apps::Screen Capture|Graphic Apps::Viewers|Home & Hobby::Astrology\\/Biorhythms\\/Mystic|Home & Hobby::Astronomy|Home & Hobby::Cataloging|Home & Hobby::Food & Drink|Home & Hobby::Genealogy|Home & Hobby::Health & Nutrition|Home & Hobby::Other|Home & Hobby::Personal Finance|Home & Hobby::Personal Interest|Home & Hobby::Recreation|Home & Hobby::Religion|Network & Internet::Ad Blockers|Network & Internet::Browser Tools|Network & Internet::Browsers|Network & Internet::Download Managers|Network & Internet::File Sharing\\/Peer to Peer|Network & Internet::FTP Clients|Network & Internet::Network Monitoring|Network & Internet::Other|Network & Internet::Remote Computing|Network & Internet::Search\\/Lookup Tools|Network & Internet::Terminal & Telnet Clients|Network & Internet::Timers & Time Synch|Network & Internet::Trace & Ping Tools|Security & Privacy::Access Control|Security & Privacy::Anti-Spam & Anti-Spy Tools|Security & Privacy::Anti-Virus Tools|Security & Privacy::Covert Surveillance|Security & Privacy::Encryption Tools|Security & Privacy::Other|Security & Privacy::Password Managers|Servers::Firewall & Proxy Servers|Servers::FTP Servers|Servers::Mail Servers|Servers::News Servers|Servers::Other Server Applications|Servers::Telnet Servers|Servers::Web Servers|System Utilities::Automation Tools|System Utilities::Backup & Restore|System Utilities::Benchmarking|System Utilities::Clipboard Tools|System Utilities::File & Disk Management|System Utilities::File Compression|System Utilities::Launchers & Task Managers|System Utilities::Other|System Utilities::Printer|System Utilities::Registry Tools|System Utilities::Shell Tools|System Utilities::System Maintenance|System Utilities::Text\\/Document Editors|Web Development::ASP & PHP|Web Development::E-Commerce|Web Development::Flash Tools|Web Development::HTML Tools|Web Development::Java & JavaScript|Web Development::Log Analysers|Web Development::Other|Web Development::Site Administration|Web Development::Wizards & Components|Web Development::XML\\/CSS Tools)$'
  ),
};

/** ======= Enumerations from PAD 4.0 ======= */
const OS_OPTIONS = [
  "Android","BlackBerry","Handheld/Mobile Other","iPhone","iPad","iPod","iTouch","Java",
  "Linux","Linux Console","Linux Gnome","Linux GPL","Linux Open Source","Mac OS X","Mac Other",
  "MS-DOS","Netware","OpenVMS","Palm","Pocket PC","Symbian","Unix","Win2000","Win7 x32","Win7 x64",
  "Win98","WinMobile","WinOther","WinServer","WinVista","WinVista x64","WinXP","Windows 8",
  "Windows Phone 7","Windows Phone 8","Windows RT","Other","Not Applicable"
];

// Grouped categories (exact strings). Only the groups used in the spec are included.
const CATEGORY_GROUPS = {
  "Audio & Multimedia": [
    "Audio & Multimedia::Audio Encoders/Decoders",
    "Audio & Multimedia::Audio File Players",
    "Audio & Multimedia::Audio File Recorders",
    "Audio & Multimedia::CD Burners",
    "Audio & Multimedia::CD Players",
    "Audio & Multimedia::Multimedia Creation Tools",
    "Audio & Multimedia::Music Composers",
    "Audio & Multimedia::Other",
    "Audio & Multimedia::Presentation Tools",
    "Audio & Multimedia::Rippers & Converters",
    "Audio & Multimedia::Speech",
    "Audio & Multimedia::Video Tools",
  ],
  Business: [
    "Business::Accounting & Finance","Business::Calculators & Converters","Business::Databases & Tools",
    "Business::Helpdesk & Remote PC","Business::Inventory & Barcoding","Business::Investment Tools",
    "Business::Math & Scientific Tools","Business::Office Suites & Tools","Business::Other",
    "Business::PIMS & Calendars","Business::Project Management","Business::Vertical Market Apps",
  ],
  Communications: [
    "Communications::Chat & Instant Messaging","Communications::Dial Up & Connection Tools",
    "Communications::E-Mail Clients","Communications::E-Mail List Management","Communications::Fax Tools",
    "Communications::Newsgroup Clients","Communications::Other Comms Tools","Communications::Other E-Mail Tools",
    "Communications::Pager Tools","Communications::Telephony","Communications::Web/Video Cams",
  ],
  Desktop: [
    "Desktop::Clocks & Alarms","Desktop::Cursors & Fonts","Desktop::Icons","Desktop::Other",
    "Desktop::Screen Savers: Art","Desktop::Screen Savers: Cartoons","Desktop::Screen Savers: Nature",
    "Desktop::Screen Savers: Other","Desktop::Screen Savers: People","Desktop::Screen Savers: Science",
    "Desktop::Screen Savers: Seasonal","Desktop::Screen Savers: Vehicles","Desktop::Themes & Wallpaper",
  ],
  Development: [
    "Development::Active X","Development::Basic, VB, VB DotNet","Development::C / C++ / C#",
    "Development::Compilers & Interpreters","Development::Components & Libraries","Development::Debugging",
    "Development::Delphi","Development::Help Tools","Development::Install & Setup","Development::Management & Distribution",
    "Development::Other","Development::Source Editors",
  ],
  Education: [
    "Education::Computer","Education::Dictionaries","Education::Geography","Education::Kids","Education::Languages",
    "Education::Mathematics","Education::Other","Education::Reference Tools","Education::Science",
    "Education::Teaching & Training Tools",
  ],
  "Games & Entertainment": [
    "Games & Entertainment::Action","Games & Entertainment::Adventure & Roleplay","Games & Entertainment::Arcade",
    "Games & Entertainment::Board","Games & Entertainment::Card","Games & Entertainment::Casino & Gambling",
    "Games & Entertainment::Kids","Games & Entertainment::Online Gaming","Games & Entertainment::Other",
    "Games & Entertainment::Puzzle & Word Games","Games & Entertainment::Simulation","Games & Entertainment::Sports",
    "Games & Entertainment::Strategy & War Games","Games & Entertainment::Tools & Editors",
  ],
  "Graphic Apps": [
    "Graphic Apps::Animation Tools","Graphic Apps::CAD","Graphic Apps::Converters & Optimizers",
    "Graphic Apps::Editors","Graphic Apps::Font Tools","Graphic Apps::Gallery & Cataloging Tools",
    "Graphic Apps::Icon Tools","Graphic Apps::Other","Graphic Apps::Screen Capture","Graphic Apps::Viewers",
  ],
  "Home & Hobby": [
    "Home & Hobby::Astrology/Biorhythms/Mystic","Home & Hobby::Astronomy","Home & Hobby::Cataloging",
    "Home & Hobby::Food & Drink","Home & Hobby::Genealogy","Home & Hobby::Health & Nutrition",
    "Home & Hobby::Other","Home & Hobby::Personal Finance","Home & Hobby::Personal Interest",
    "Home & Hobby::Recreation","Home & Hobby::Religion",
  ],
  "Network & Internet": [
    "Network & Internet::Ad Blockers","Network & Internet::Browser Tools","Network & Internet::Browsers",
    "Network & Internet::Download Managers","Network & Internet::File Sharing/Peer to Peer","Network & Internet::FTP Clients",
    "Network & Internet::Network Monitoring","Network & Internet::Other","Network & Internet::Remote Computing",
    "Network & Internet::Search/Lookup Tools","Network & Internet::Terminal & Telnet Clients",
    "Network & Internet::Timers & Time Synch","Network & Internet::Trace & Ping Tools",
  ],
  "Security & Privacy": [
    "Security & Privacy::Access Control","Security & Privacy::Anti-Spam & Anti-Spy Tools",
    "Security & Privacy::Anti-Virus Tools","Security & Privacy::Covert Surveillance","Security & Privacy::Encryption Tools",
    "Security & Privacy::Other","Security & Privacy::Password Managers",
  ],
  Servers: [
    "Servers::Firewall & Proxy Servers","Servers::FTP Servers","Servers::Mail Servers","Servers::News Servers",
    "Servers::Other Server Applications","Servers::Telnet Servers","Servers::Web Servers",
  ],
  "System Utilities": [
    "System Utilities::Automation Tools","System Utilities::Backup & Restore","System Utilities::Benchmarking",
    "System Utilities::Clipboard Tools","System Utilities::File & Disk Management","System Utilities::File Compression",
    "System Utilities::Launchers & Task Managers","System Utilities::Other","System Utilities::Printer",
    "System Utilities::Registry Tools","System Utilities::Shell Tools","System Utilities::System Maintenance",
    "System Utilities::Text/Document Editors",
  ],
  "Web Development": [
    "Web Development::ASP & PHP","Web Development::E-Commerce","Web Development::Flash Tools",
    "Web Development::HTML Tools","Web Development::Java & JavaScript","Web Development::Log Analysers",
    "Web Development::Other","Web Development::Site Administration","Web Development::Wizards & Components",
    "Web Development::XML/CSS Tools",
  ],
};

/** ========= Structured config (matches your TODO) ========= */
const padConfig = {
  companyName: {
    label: "Company Name",
    padName: "Company_Name",
    type: "text",
    regex: padRegex.Company_Name,
    hint: "2–40 chars, no tabs or '<'.",
    required: true,
  },
  companyWebsite: {
    label: "Company Website",
    padName: "Company_WebSite_URL",
    type: "url",
    regex: padRegex.Company_WebSite_URL,
    hint: "Must start with http(s):// ; 2–120 chars.",
    required: true,
  },
  contactEmail: {
    label: "Contact Email",
    padName: "Contact_Email",
    type: "email",
    regex: padRegex.Contact_Email,
    hint: "Spec uses length-style email rule (user@host.tld).",
    required: true,
  },
  programName: {
    label: "Program Name",
    padName: "Program_Name",
    type: "text",
    regex: padRegex.Program_Name,
    hint: "1–40 chars. Do not include version.",
    required: true,
  },
  version: {
    label: "Version",
    padName: "Program_Version",
    type: "text",
    regex: padRegex.Program_Version,
    hint: "1–15 chars; letters, digits, dot, underscore or dash.",
    required: true,
  },
  releaseDate: {
    label: "Release Date",
    padName: null, // yields Month/Day/Year fields
    type: "date",
    hint: "Generates PAD fields: month (01–12), day (01–31), year (1900–2199).",
    required: true,
  },
  osSupport: {
    label: "Supported OS",
    padName: "Program_OS_Support",
    type: "multiselect", // multi-select
    options: OS_OPTIONS,
    hint: "Choose one or more entries from the PAD spec list.",
    required: true,
  },
  category: {
    label: "Category",
    padName: "Program_Category_Class",
    type: "select", // single select
    options: CATEGORY_GROUPS,
    hint: "Select the exact spec term.",
    required: true,
  },
  downloadUrl: {
    label: "Download URL",
    padName: "Primary_Download_URL",
    type: "url",
    regex: padRegex.Primary_Download_URL,
    hint: "http(s)/ftp + allowed file extensions (e.g., .apk, .zip, .exe).",
    required: true,
  },
  screenshotUrl: {
    label: "Screenshot URL",
    padName: "Application_Screenshot_URL",
    type: "url",
    regex: padRegex.Application_Screenshot_URL,
    hint: "http(s) + .gif/.jpg/.png",
    required: true,
  },
  iconUrl: {
    label: "Icon URL",
    padName: "Application_Icon_URL",
    type: "url",
    regex: padRegex.Application_Icon_URL,
    hint: "http(s) + .gif/.jpg/.png (square at least 128x128).",
    required: true,
  },
  description: {
    label: "Description",
    padName: "Char_Desc_450",
    type: "textarea",
    regex: padRegex.Char_Desc_450,
    hint: "1–450 chars, single line, no HTML.",
    required: true,
    rows: 5,
  },
};

// map: form key -> PAD field name (for iteration)
const fieldMap = Object.fromEntries(
  Object.entries(padConfig).map(([k, v]) => [k, v.padName ?? null])
);

/** ===== Helpers ===== */
const escapeXml = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export default function PadGenerator() {
  const [form, setForm] = useState({
    companyName: "",
    companyWebsite: "",
    contactEmail: "",
    programName: "",
    version: "",
    releaseDate: "",
    osSupport: ["Android"], // default one
    category: "Network & Internet::Remote Computing",
    description: "",
    downloadUrl: "",
    screenshotUrl: "",
    iconUrl: "",
  });

  const [xmlOutput, setXmlOutput] = useState("");
  const [errors, setErrors] = useState({});
  const [copiedFeedback, setCopiedFeedback] = useState(false);
  const topRef = useRef(null);

  const categoryOptions = useMemo(() => CATEGORY_GROUPS, []);
  const osOptions = useMemo(() => OS_OPTIONS, []);

  const handleChange = (e) => {
    const { name, value, type, multiple, selectedOptions } = e.target;
    if (multiple) {
      const vals = Array.from(selectedOptions).map((o) => o.value);
      setForm((p) => ({ ...p, [name]: vals }));
      if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
      return;
    }
    setForm((p) => ({ ...p, [name]: type === "number" ? Number(value) : value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const validateForm = () => {
    const e = {};

    // Required checks
    for (const [key, cfg] of Object.entries(padConfig)) {
      const v = form[key];
      if (cfg.required) {
        if (cfg.type === "multiselect") {
          if (!Array.isArray(v) || v.length === 0) e[key] = `${cfg.label} is required`;
        } else if (!v || String(v).trim() === "") {
          e[key] = `${cfg.label} is required`;
        }
      }
    }

    // Regex + membership checks
    if (Object.keys(e).length === 0) {
      for (const [key, cfg] of Object.entries(padConfig)) {
        const padName = cfg.padName;
        if (!padName) continue;

        if (cfg.type === "multiselect") {
          // all values must be in OS_OPTIONS
          const bad = (form[key] || []).filter((x) => !osOptions.includes(x));
          if (bad.length) e[key] = `Unsupported OS value: ${bad.join(", ")}`;
          // And combined string must match the spec guard regex
          const joined = (form[key] || []).join(", ");
          if (!padRegex.Program_OS_Support.test(joined)) {
            e[key] = "OS list must be comma/space separated PAD terms.";
          }
          continue;
        }

        if (cfg.type === "select") {
          // category must be exactly one of the flattened category list
          const flat = Object.values(categoryOptions).flat();
          if (!flat.includes(form[key])) {
            e[key] = "Select a category from the PAD list.";
          } else if (padRegex.Program_Category_Class && !padRegex.Program_Category_Class.test(form[key])) {
            e[key] = "Invalid category value.";
          }
          continue;
        }

        // text/url/email/textarea — regex check
        const raw = (form[key] || "").toString().trim();
        const re = cfg.regex;
        if (re && !re.test(raw)) e[key] = `Invalid format for ${cfg.label}`;
      }

      // Date validity + PAD year range
      const d = new Date(form.releaseDate);
      if (isNaN(d.getTime())) {
        e.releaseDate = "Invalid Release Date";
      } else {
        const year = d.getFullYear();
        if (year < 1900 || year > 2199) e.releaseDate = "Year must be 1900–2199";
      }
    }

    return e;
  };

  const generateXml = () => {
    const v = validateForm();
    setErrors(v);
    setXmlOutput("");
    if (Object.keys(v).length > 0) {
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const d = new Date(form.releaseDate);
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const yyyy = d.getFullYear();

    // Serialize OS (comma + space) per PAD examples
    const osJoined = form.osSupport.join(", ");

    // Escape content for XML safety
    const x = (s) => escapeXml(String(s ?? "").trim());

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<XML_DIZ_INFO>
  <MASTER_PAD_VERSION_INFO>
    <MASTER_PAD_VERSION>4.0</MASTER_PAD_VERSION>
    <MASTER_PAD_EDITOR>Vasilkoff PAD Make 1.0</MASTER_PAD_EDITOR>
    <MASTER_PAD_EDITOR_URL>https://tools.vasilkoff.com/pad-make</MASTER_PAD_EDITOR_URL>
    <MASTER_PAD_INFO>Portable Application Description (PAD) is a structured XML format that describes software applications for easy submission to directories.</MASTER_PAD_INFO>
    <CERTIFIED>N</CERTIFIED>
    <CERTIFICATE_ID></CERTIFICATE_ID>
    <CERTIFICATE_LICENSE></CERTIFICATE_LICENSE>
  </MASTER_PAD_VERSION_INFO>

  <Company_Info>
    <Company_Name>${x(form.companyName)}</Company_Name>
    <Company_WebSite_URL>${x(form.companyWebsite)}</Company_WebSite_URL>
    <Contact_Info>
      <Contact_Email>${x(form.contactEmail)}</Contact_Email>
    </Contact_Info>
  </Company_Info>

  <Program_Info>
    <Program_Name>${x(form.programName)}</Program_Name>
    <Program_Version>${x(form.version)}</Program_Version>
    <Program_Release_Month>${mm}</Program_Release_Month>
    <Program_Release_Day>${dd}</Program_Release_Day>
    <Program_Release_Year>${yyyy}</Program_Release_Year>
    <Program_Type>Freeware</Program_Type>
    <Program_Category_Class>${x(form.category)}</Program_Category_Class>
    <Program_OS_Support>${x(osJoined)}</Program_OS_Support>
  </Program_Info>

  <Web_Info>
    <Application_URLs>
      <Application_Info_URL>${x(form.companyWebsite)}</Application_Info_URL>
      <Application_Screenshot_URL>${x(form.screenshotUrl)}</Application_Screenshot_URL>
      <Application_Icon_URL>${x(form.iconUrl)}</Application_Icon_URL>
    </Application_URLs>
    <Download_URLs>
      <Primary_Download_URL>${x(form.downloadUrl)}</Primary_Download_URL>
    </Download_URLs>
  </Web_Info>

  <Program_Descriptions>
    <English>
      <Char_Desc_450>${x(form.description)}</Char_Desc_450>
    </English>
  </Program_Descriptions>
</XML_DIZ_INFO>`.trim();

    setXmlOutput(xml);
    setTimeout(() => {
      document.getElementById("pad-xml-output")?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  const downloadXml = () => {
    if (!xmlOutput) return;
    const blob = new Blob([xmlOutput], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${form.programName || "padfile"}.xml`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyXmlToClipboard = async () => {
    if (!xmlOutput) return;
    try {
      await navigator.clipboard.writeText(xmlOutput);
      setCopiedFeedback(true);
      setTimeout(() => setCopiedFeedback(false), 2000);
    } catch (err) {
      console.error("Failed to copy to clipboard:", err);
    }
  };

  // Renderers
  const renderInput = (key, cfg) => (
    <div key={key}>
      <label className="block font-medium">{cfg.label}</label>
      <input
        type={cfg.type}
        name={key}
        value={form[key]}
        onChange={handleChange}
        aria-invalid={!!errors[key]}
        className={`w-full border p-2 rounded ${errors[key] ? "border-red-500" : "border-gray-300"}`}
        placeholder={cfg.placeholder || ""}
      />
      {cfg.hint && <p className="text-xs text-gray-500 mt-1">{cfg.hint}</p>}
      {errors[key] && <p className="text-red-600 text-sm mt-1">{errors[key]}</p>}
    </div>
  );

  const renderTextarea = (key, cfg) => (
    <div key={key}>
      <label className="block font-medium">{cfg.label}</label>
      <textarea
        name={key}
        rows={cfg.rows || 4}
        value={form[key]}
        onChange={(e) => {
          // soft-limit 450 chars
          const next = e.target.value;
          setForm((p) => ({ ...p, [key]: next }));
          if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
        }}
        aria-invalid={!!errors[key]}
        className={`w-full border p-2 rounded ${errors[key] ? "border-red-500" : "border-gray-300"}`}
        placeholder="Short app description (1–450 chars, no HTML)…"
      />
      <div className="flex justify-between">
        {cfg.hint && <p className="text-xs text-gray-500 mt-1">{cfg.hint}</p>}
        <p className="text-xs text-gray-500 mt-1">{(form[key] || "").length}/450</p>
      </div>
      {errors[key] && <p className="text-red-600 text-sm mt-1">{errors[key]}</p>}
    </div>
  );

  const renderDate = (key, cfg) => (
    <div key={key}>
      <label className="block font-medium">{cfg.label}</label>
      <input
        type="date"
        name={key}
        value={form[key]}
        onChange={handleChange}
        aria-invalid={!!errors[key]}
        className={`w-full border p-2 rounded ${errors[key] ? "border-red-500" : "border-gray-300"}`}
      />
      {cfg.hint && <p className="text-xs text-gray-500 mt-1">{cfg.hint}</p>}
      {errors[key] && <p className="text-red-600 text-sm mt-1">{errors[key]}</p>}
    </div>
  );

  const renderMultiSelect = (key, cfg) => (
    <div key={key}>
      <label className="block font-medium">{cfg.label}</label>
      <select
        name={key}
        multiple
        value={form[key]}
        onChange={handleChange}
        aria-invalid={!!errors[key]}
        className={`w-full border p-2 rounded h-40 ${errors[key] ? "border-red-500" : "border-gray-300"}`}
      >
        {cfg.options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {cfg.hint && <p className="text-xs text-gray-500 mt-1">{cfg.hint}</p>}
      {errors[key] && <p className="text-red-600 text-sm mt-1">{errors[key]}</p>}
    </div>
  );

  const renderSelect = (key, cfg) => (
    <div key={key}>
      <label className="block font-medium">{cfg.label}</label>
      <select
        name={key}
        value={form[key]}
        onChange={handleChange}
        aria-invalid={!!errors[key]}
        className={`w-full border p-2 rounded ${errors[key] ? "border-red-500" : "border-gray-300"}`}
      >
        {Object.entries(cfg.options).map(([group, items]) => (
          <optgroup key={group} label={group}>
            {items.map((v) => (
              <option key={v} value={v}>
                { v}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      {cfg.hint && <p className="text-xs text-gray-500 mt-1">{cfg.hint}</p>}
      {errors[key] && <p className="text-red-600 text-sm mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="border-t pt-6 mt-10" ref={topRef}>
      <form className="space-y-4 mb-10" noValidate>
        {Object.entries(padConfig).map(([key, cfg]) => {
          if (cfg.type === "textarea") return renderTextarea(key, cfg);
          if (cfg.type === "date") return renderDate(key, cfg);
          if (cfg.type === "multiselect") return renderMultiSelect(key, cfg);
          if (cfg.type === "select") return renderSelect(key, cfg);
          return renderInput(key, cfg);
        })}
        <button type="button" onClick={generateXml} className="w-full btn-red" aria-label="Generate PAD XML output">
          Generate XML
        </button>
      </form>

      {xmlOutput && (
        <div className="border-t pt-6" id="pad-xml-output">
          <h3 className="font-semibold mb-3">Generated PAD XML</h3>
          <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto whitespace-pre-wrap">
            {xmlOutput}
          </pre>
          <div className="flex gap-2 mt-4">
            <button onClick={downloadXml} className="flex-1 btn-red">
              Download XML
            </button>
            <button
              onClick={copyXmlToClipboard}
              className={`flex-1 ${copiedFeedback ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600 hover:bg-gray-700'} text-white py-2 px-4 rounded transition-colors`}
              aria-label="Copy XML to clipboard"
            >
              {copiedFeedback ? '✓ Copied!' : 'Copy XML'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
