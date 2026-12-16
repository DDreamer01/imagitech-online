"use client";

import React, { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";

interface MermaidProps {
  chart: string;
}

let mermaidCount = 0;

export default function Mermaid({ chart }: MermaidProps) {
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const idRef = useRef<string>(`mermaid-${++mermaidCount}`);

  useEffect(() => {
    setMounted(true);
    const updateTheme = () => {
      setIsLight(document.documentElement.classList.contains("light"));
    };
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;

    async function renderChart() {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: isLight ? "default" : "dark",
          securityLevel: "loose",
          themeVariables: isLight
            ? {
                background: "#F7F6F2",
                primaryColor: "#E3E0D9",
                primaryTextColor: "#1C1917",
                primaryBorderColor: "#1C1917",
                lineColor: "#B55437",
                secondaryColor: "#EDEBE8",
                tertiaryColor: "#F7F6F2",
                fontSize: "13px",
                fontFamily: "var(--font-mono)",
              }
            : {
                background: "#181818",
                primaryColor: "#222222",
                primaryTextColor: "#F2F2F2",
                lineColor: "#CF7253",
                fontSize: "13px",
                fontFamily: "var(--font-mono)",
              },
        });

        const cleanedChart = chart.trim();
        const renderId = `mermaid-${++mermaidCount}`;
        idRef.current = renderId;
        const { svg: renderedSvg } = await mermaid.render(renderId, cleanedChart);
        if (active) {
          setSvg(renderedSvg);
          setError(null);
        }
      } catch (err) {
        console.error("Mermaid parsing error:", err);
        if (active) {
          const errMsg = err instanceof Error ? err.message : "Failed to render Mermaid diagram.";
          setError(errMsg);
        }
      }
    }

    renderChart();

    return () => {
      active = false;
    };
  }, [chart, isLight]);

  // Lock scroll when zoomed
  useEffect(() => {
    if (isZoomed) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isZoomed]);

  if (error) {
    return (
      <div className="my-6 p-4 border border-destructive/30 bg-destructive/5 text-destructive font-mono text-xs">
        <div className="font-semibold mb-1">Mermaid Syntax Error:</div>
        <pre className="whitespace-pre-wrap">{error}</pre>
      </div>
    );
  }

  if (!svg) {
    return (
      <div className="my-6 flex items-center justify-center p-8 border border-slate-800 bg-slate-950/30 light:bg-slate-900 brutal-card-static text-slate-400 font-mono text-xs animate-pulse">
        Rendering diagram...
      </div>
    );
  }

  return (
    <>
      <div className="my-6 relative group border border-slate-800 bg-slate-950/30 light:bg-slate-900 brutal-card-static p-5 overflow-hidden transition-all hover:border-sky-400/50">
        <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-800/80 text-xs font-mono text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-sky-400"></span>
            Architecture Flowchart
          </span>
          <button
            onClick={() => setIsZoomed(true)}
            type="button"
            className="flex items-center gap-1 px-2 py-0.5 border border-slate-800 bg-slate-950/60 light:bg-sky-950 brutal-btn hover:bg-slate-900 hover:text-sky-400 transition-colors text-[11px] cursor-pointer"
            aria-label="Zoom diagram"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
            </svg>
            <span>Zoom</span>
          </button>
        </div>

        <div 
          className="flex justify-center overflow-x-auto py-2 cursor-pointer"
          onClick={() => setIsZoomed(true)}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      </div>

      {/* Click-to-Zoom Modal */}
      {mounted && isZoomed && createPortal(
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-sm p-4 md:p-8"
          onClick={() => setIsZoomed(false)}
        >
          <div 
            className="relative max-w-5xl w-full max-h-[90vh] bg-slate-900 border border-slate-800 brutal-card-static p-6 shadow-2xl overflow-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <span className="font-mono text-sm font-bold text-slate-100">
                Architecture Diagram View
              </span>
              <button
                onClick={() => setIsZoomed(false)}
                type="button"
                className="p-1.5 text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close zoomed view"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div 
              className="flex justify-center items-center py-6 overflow-auto"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
