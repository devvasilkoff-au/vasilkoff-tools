"use client";
import { useEffect, useState } from "react";

export default function PADSpecShell() {
  const [spec, setSpec] = useState(null);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/pad/pad-spec.json")
      .then((res) => res.json())
      .then((data) => {
        setSpec(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading specification…</p>;
  if (!spec) return <p className="text-red-600">Failed to load PAD specification.</p>;

  const fields = spec.PAD_Spec?.Fields?.Field ?? [];
  const filtered = fields.filter(
    (f) =>
      f.Title.toLowerCase().includes(filter.toLowerCase()) ||
      f.Name.toLowerCase().includes(filter.toLowerCase()) ||
      f.Path.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <section>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search field name or path…"
          className="w-full max-w-md border border-gray-300 rounded-lg p-2"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <p className="text-sm text-gray-500 mt-1">
          Showing {filtered.length} of {fields.length} fields
        </p>
      </div>

      <div className="space-y-8">
        {filtered.map((field) => (
          <section
            key={field.Name}
            className="border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {field.Title || field.Name}
            </h3>

            <p className="text-sm text-gray-700 mb-1">
              <span className="font-medium text-gray-800">XML Path:</span>{" "}
              <code className="text-gray-600">{field.Path}</code>
            </p>

            {field.RegEx && (
              <div className="mb-2">
                <p className="text-sm font-medium text-gray-800">
                  Format / RegEx:
                </p>
                <pre className="bg-gray-100 text-gray-700 text-xs p-2 rounded overflow-x-auto">
                  {field.RegEx}
                </pre>
              </div>
            )}

            <p className="text-gray-800 leading-relaxed">
              {field.ShortDescription || "No description provided."}
            </p>
          </section>
        ))}
      </div>
    </section>
  );
}
