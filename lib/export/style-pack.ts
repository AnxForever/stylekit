import type { DesignStyle } from "../styles";
import type { StyleTokens } from "../styles/tokens";
import { generateStylePack, type StylePackFile, type StylePackOptions } from "./style-pack-files";

export { generateStylePack, type StylePackFile, type StylePackOptions };

export function downloadFile(file: StylePackFile): void {
  const blob = new Blob([file.content], { type: file.mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = file.filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function downloadAllAsZip(
  style: DesignStyle,
  tokens?: StyleTokens,
  options?: StylePackOptions
): Promise<void> {
  const files = generateStylePack(style, tokens, options);
  const { default: JSZip } = await import("jszip");
  const zip = new JSZip();

  for (const file of files) {
    zip.file(file.filename, file.content);
  }

  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${style.slug}-style-pack.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
