import { useState, useEffect, useRef } from "react";
import type { Resource } from "./useResourceManager";

export type CompileStatus = "idle" | "compiling" | "success" | "error";

export interface CompileResult {
  html: string;
  status: CompileStatus;
  error: string | null;
}

const DEBOUNCE_MS = 800;

interface ImgPlaceholder {
  id: string;
  filename: string;
}

/** Strip unsupported packages and replace \includegraphics with safe placeholders */
function preprocessLatexSource(source: string): {
  processedSource: string;
  placeholders: ImgPlaceholder[];
} {
  const placeholders: ImgPlaceholder[] = [];

  const processedSource = source
    // Remove packages latex.js cannot handle
    .replace(/\\usepackage(?:\[[^\]]*\])?\{graphicx\}/g, "")
    .replace(/\\usepackage(?:\[[^\]]*\])?\{epsfig\}/g, "")
    // Replace \includegraphics[opts]{filename} with a unique alphanumeric token
    .replace(
      /\\includegraphics(?:\[[^\]]*\])?\{([^}]+)\}/g,
      (_, filename: string) => {
        const id = `IMGPH${placeholders.length}`;
        placeholders.push({ id, filename: filename.trim() });
        return `\\texttt{${id}}`;
      },
    );

  return { processedSource, placeholders };
}

/** Replace placeholder tokens in generated HTML with actual <img> or a styled fallback */
function postprocessHtml(
  html: string,
  placeholders: ImgPlaceholder[],
  resources: Resource[],
): string {
  const dataUrlMap = new Map(
    resources.filter((r) => r.dataUrl).map((r) => [r.name, r.dataUrl!]),
  );

  let result = html;
  for (const { id, filename } of placeholders) {
    const dataUrl = dataUrlMap.get(filename);
    const replacement = dataUrl
      ? `<img src="${dataUrl}" style="max-width:100%;height:auto;display:block;margin:0.5rem 0;" alt="${filename}" />`
      : `<span style="display:inline-flex;align-items:center;gap:6px;border:1px dashed #9ca3af;padding:6px 12px;border-radius:4px;color:#6b7280;font-size:0.875em;">&#128247; ${filename}</span>`;
    result = result.replaceAll(id, replacement);
  }
  return result;
}

export const useLatexCompiler = (
  latexSource: string,
  resources: Resource[] = [],
): CompileResult => {
  const [result, setResult] = useState<CompileResult>({
    html: "",
    status: "idle",
    error: null,
  });

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!latexSource.trim()) {
      setResult({ html: "", status: "idle", error: null });
      return;
    }

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(async () => {
      setResult((prev) => ({ ...prev, status: "compiling", error: null }));
      try {
        const { processedSource, placeholders } =
          preprocessLatexSource(latexSource);

        const [{ parse, HtmlGenerator }, baseCSS, articleCSS] =
          await Promise.all([
            import("latex.js"),
            fetch("/latex-css/base.css").then((r) => r.text()),
            fetch("/latex-css/article.css").then((r) => r.text()),
          ]);
        const generator = new HtmlGenerator({ hyphenate: false });
        const doc = parse(processedSource, { generator });

        const bodyFrag = doc.domFragment() as DocumentFragment;
        const div = document.createElement("div");
        div.appendChild(bodyFrag.cloneNode(true));
        const bodyContent = div.innerHTML;

        let fullHtml = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>${baseCSS}</style>
<style>${articleCSS}</style>
<style>
body, .page {
  grid-template-columns: [margin-left] 1rem [body] 1fr [margin-right] 0px !important;
}
</style>
</head>
<body>
${bodyContent}
</body>
</html>`;

        fullHtml = postprocessHtml(fullHtml, placeholders, resources);

        setResult({ html: fullHtml, status: "success", error: null });
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        setResult({ html: "", status: "error", error: message });
      }
    }, DEBOUNCE_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [latexSource, resources]);

  return result;
};
