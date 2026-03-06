import { useState, useEffect, useCallback } from "react";

export interface Resource {
  id: string;
  name: string;
  path: string;
  type: "image" | "bibliography" | "latex" | "other";
  size: number;
  addedAt: number;
  dataUrl?: string;
}

const STORAGE_KEY = "ketikaja_resources";
const IMAGE_DATA_URL_LIMIT = 5 * 1024 * 1024; // 5 MB

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function detectType(filename: string): Resource["type"] {
  const ext = filename.split(".").pop()?.toLowerCase() ?? "";
  if (["png", "jpg", "jpeg", "gif", "svg", "pdf", "eps"].includes(ext))
    return "image";
  if (["bib"].includes(ext)) return "bibliography";
  if (["tex", "sty", "cls"].includes(ext)) return "latex";
  return "other";
}

function loadFromStorage(): Resource[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Resource[]) : [];
  } catch {
    return [];
  }
}

function saveToStorage(resources: Resource[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resources));
}

export function useResourceManager() {
  const [resources, setResources] = useState<Resource[]>(loadFromStorage);

  useEffect(() => {
    saveToStorage(resources);
  }, [resources]);

  const addFiles = useCallback(async (files: FileList | File[]) => {
    const arr = Array.from(files);
    const newResources: Resource[] = await Promise.all(
      arr.map(async (file): Promise<Resource> => {
        const type = detectType(file.name);
        let dataUrl: string | undefined;
        if (type === "image" && file.size < IMAGE_DATA_URL_LIMIT) {
          try {
            dataUrl = await readAsDataUrl(file);
          } catch {
            // ignore read errors
          }
        }
        return {
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          name: file.name,
          path: file.name,
          type,
          size: file.size,
          addedAt: Date.now(),
          dataUrl,
        };
      }),
    );
    setResources((prev) => {
      const existingNames = new Set(prev.map((r) => r.name));
      const deduped = newResources.filter((r) => !existingNames.has(r.name));
      return [...prev, ...deduped];
    });
  }, []);

  const removeResource = useCallback((id: string) => {
    setResources((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const dataUrlMap = Object.fromEntries(
    resources.filter((r) => r.dataUrl).map((r) => [r.name, r.dataUrl!]),
  );

  return { resources, addFiles, removeResource, dataUrlMap };
}
