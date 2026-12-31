/** Junta várias fotos numa folha só, cada uma com o seu nome. */
export interface Photo {
  label: string;
  png: Buffer;
}

export function sheetLayout(kind: "historia" | "aula", width: number) {
  if (kind === "historia") return { thumb: 300, columns: 6 };
  return width < 500 ? { thumb: 280, columns: 7 } : { thumb: 560, columns: 3 };
}

export function sheetHtml(photos: Photo[], { thumb, columns }: ReturnType<typeof sheetLayout>) {
  const cells = photos.map(
    ({ label, png }) =>
      `<div>${label}<img style="width:${thumb}px;display:block" src="data:image/png;base64,${png.toString("base64")}"></div>`,
  );
  return (
    '<!DOCTYPE html><meta charset="utf-8"><body style="margin:0;background:#777;display:grid;' +
    `grid-template-columns:repeat(${columns},${thumb}px);gap:6px;font:12px sans-serif;color:#fff;align-items:start">` +
    cells.join("") +
    "</body>"
  );
}
