import type { Document } from "../types/document.types";

export const fetchMyDocuments = async (token: string): Promise<Document[]> => {
  const res = await fetch(
    "https://api-ketikaja.mrz.my.id/user/self/documents",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch documents");
  }

  return res.json();
};
