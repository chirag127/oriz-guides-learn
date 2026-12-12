import { useEffect, useId, useRef, useState } from 'react';

interface MermaidProps {
  readonly chart: string;
}

let initialized: 'light' | 'dark' | null = null;

/**
 * Mermaid diagram. The static HTML shows the diagram source in a <pre> (readable without JavaScript);
 * the mermaid library (large) loads only when the diagram scrolls near the viewport.
 */
export function MermaidImpl({ chart }: MermaidProps) {
  const ref = useRef<HTMLDivElement>(null);
  const svgRef = useRef<HTMLDivElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  // Insert the rendered SVG as a parsed DOM node (no HTML string injection).
  useEffect(() => {
    const host = svgRef.current;
    if (!host || !svg) return;
    const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
    const node = doc.documentElement;
    if (node.nodeName.toLowerCase() !== 'svg') {
      setFailed(true);
      return;
    }
    host.replaceChildren(document.importNode(node, true));
  }, [svg]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let cancelled = false;

    const render = async (): Promise<void> => {
      try {
        const mermaid = (await import('mermaid')).default;
        const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
        if (initialized !== theme) {
          mermaid.initialize({
            startOnLoad: false,
            theme: theme === 'dark' ? 'dark' : 'neutral',
            securityLevel: 'strict',
          });
          initialized = theme;
        }
        const result = await mermaid.render(`mermaid-${id}`, chart);
        if (!cancelled) setSvg(result.svg);
      } catch {
        if (!cancelled) setFailed(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void render();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [chart, id]);

  return (
    <div ref={ref} className="not-prose my-6 overflow-x-auto rounded-lg border bg-card p-4" data-mermaid="">
      {svg && !failed ? (
        <div ref={svgRef} className="flex justify-center [&_svg]:h-auto [&_svg]:max-w-full" />
      ) : (
        <pre className="overflow-x-auto text-xs text-muted-foreground">
          <code>{chart}</code>
        </pre>
      )}
    </div>
  );
}
