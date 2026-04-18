'use client';
import { useState } from "react";
export default function Home() {
  const [figure_type, setFigureType] = useState("");
  const [raw_data_description, setRawDataDescription] = useState("");
  const [experimental_context, setExperimentalContext] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const accentColor = "hsl(200, 45%, 45%)";
  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ figure_type, raw_data_description, experimental_context }) });
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) { setOutput("Error: " + e.message); }
    setLoading(false);
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI Scientific Figure Generator</h1>
          <p className="text-gray-400 mb-8">Design publication-quality scientific figures with proper visualization choices.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Figure Type</label>
              <select value={figure_type} onChange={e => setFigureType(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-slate-400">
                <option value="">Select figure type...</option>
                <option value="bar_chart">Bar Chart (categorical comparisons)</option>
                <option value="scatter_plot">Scatter Plot (correlations)</option>
                <option value="line_graph">Line Graph (time series, dose-response)</option>
                <option value="box_plot">Box Plot (distributions)</option>
                <option value="heatmap">Heatmap (high-dimensional data)</option>
                <option value="network_graph">Network Graph (interactions)</option>
                <option value="pathway_diagram">Biological Pathway Diagram</option>
                <option value="western_blot">Western Blot / Gel Quantification</option>
                <option value="confocal_image">Confocal / Fluorescence Image Layout</option>
                <option value="multi_panel">Multi-panel Figure (A, B, C, D)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Raw Data Description</label>
              <textarea value={raw_data_description} onChange={e => setRawDataDescription(e.target.value)} rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-slate-400 resize-none" placeholder="Describe your data: variables, groups, sample sizes, units, ranges, distributions..." />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Experimental Context</label>
              <textarea value={experimental_context} onChange={e => setExperimentalContext(e.target.value)} rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-slate-400 resize-none" placeholder="Field (biology, chemistry, physics...), journal standards, panel layout preferences..." />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-opacity disabled:opacity-50" style={{ backgroundColor: accentColor }}>
              {loading ? "Designing Figure..." : "Design Scientific Figure"}
            </button>
          </form>
          {output && <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg"><pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre></div>}
        </div>
      </div>
    </div>
  );
}