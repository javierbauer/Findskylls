"use client";

import { useState, useRef } from "react";

interface TemplateField {
  key: string;
  label: string;
  description: string;
  type: "text" | "date" | "number" | "email" | "address";
  required: boolean;
}

interface Template {
  title: string;
  description: string;
  template: string;
  fields: TemplateField[];
}

type AppState = "input" | "generating" | "result";

export default function Home() {
  const [state, setState] = useState<AppState>("input");
  const [inputText, setInputText] = useState("");
  const [rawOutput, setRawOutput] = useState("");
  const [template, setTemplate] = useState<Template | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  async function handleGenerate() {
    if (!inputText.trim()) return;
    setError("");
    setRawOutput("");
    setTemplate(null);
    setState("generating");

    abortRef.current = new AbortController();

    try {
      const res = await fetch("/api/generate-template", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText }),
        signal: abortRef.current.signal,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Request failed");
      }

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6);
          if (data === "[DONE]") break;

          try {
            const parsed = JSON.parse(data);
            if (parsed.error) throw new Error(parsed.error);
            if (parsed.text) {
              accumulated += parsed.text;
              setRawOutput(accumulated);
            }
          } catch {
            // ignore JSON parse errors on partial chunks
          }
        }
      }

      const jsonMatch = accumulated.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Could not parse template from response");
      const parsed: Template = JSON.parse(jsonMatch[0]);
      setTemplate(parsed);
      setState("result");
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setError(err instanceof Error ? err.message : "Something went wrong");
      setState("input");
    }
  }

  function handleCancel() {
    abortRef.current?.abort();
    setState("input");
  }

  function handleCopyTemplate() {
    if (!template) return;
    navigator.clipboard.writeText(template.template);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function highlightPlaceholders(text: string) {
    const parts = text.split(/({{[^}]+}})/g);
    return parts.map((part, i) =>
      part.startsWith("{{") ? (
        <span
          key={i}
          className="bg-amber-100 text-amber-800 border border-amber-300 rounded px-1 font-mono text-sm font-semibold"
        >
          {part}
        </span>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Agreement Template Generator</h1>
            <p className="text-sm text-gray-500">Paste an agreement → get a reusable template with variable fields</p>
          </div>
          {state === "result" && (
            <button
              onClick={() => { setState("input"); setTemplate(null); setRawOutput(""); }}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              ← New Template
            </button>
          )}
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {state === "input" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Paste your agreement text
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste a contract, NDA, service agreement, or any legal document here..."
                className="w-full h-80 p-4 border border-gray-300 rounded-lg font-mono text-sm text-gray-800 bg-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-400 mt-1">{inputText.length} characters</p>
            </div>
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                {error}
              </div>
            )}
            <button
              onClick={handleGenerate}
              disabled={inputText.trim().length < 50}
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Generate Template
            </button>
          </div>
        )}

        {state === "generating" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                <span className="text-sm font-medium text-gray-700">Analyzing agreement and extracting variables...</span>
              </div>
              <button
                onClick={handleCancel}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Cancel
              </button>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4 min-h-40 font-mono text-sm text-gray-600 whitespace-pre-wrap overflow-auto max-h-96">
              {rawOutput || <span className="text-gray-400 animate-pulse">Thinking...</span>}
            </div>
          </div>
        )}

        {state === "result" && template && (
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">{template.title}</h2>
                  <p className="text-sm text-gray-500 mt-1">{template.description}</p>
                </div>
                <button
                  onClick={handleCopyTemplate}
                  className="px-4 py-2 text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  {copied ? "✓ Copied!" : "Copy Template"}
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                <span>{template.fields.length} variable fields</span>
                <span className="text-gray-300">·</span>
                <span className="text-amber-600 font-medium">
                  {template.fields.filter(f => f.required).length} required
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Template Preview</h3>
                <div className="bg-white border border-gray-200 rounded-lg p-6 font-serif text-sm text-gray-700 leading-relaxed whitespace-pre-wrap min-h-64 max-h-[600px] overflow-y-auto">
                  {highlightPlaceholders(template.template)}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Variable Fields</h3>
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {template.fields.map((field) => (
                    <div key={field.key} className="bg-white border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-xs text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                          {"{{"}{field.key}{"}}"}
                        </span>
                        {field.required && (
                          <span className="text-xs text-red-500 font-medium">required</span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-gray-800">{field.label}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{field.description}</p>
                      <span className="inline-block mt-1.5 text-xs px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded">
                        {field.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
