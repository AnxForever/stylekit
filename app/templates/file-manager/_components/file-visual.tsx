import { File, FileImage, FileText, Film, Folder, Music, type LucideIcon } from "lucide-react";

import type { FileKind } from "../_data";

const TYPE_STYLES: Record<FileKind, { icon: LucideIcon; className: string }> = {
  folder: { icon: Folder, className: "text-blue-500 bg-blue-50" },
  image: { icon: FileImage, className: "text-pink-500 bg-pink-50" },
  document: { icon: FileText, className: "text-orange-500 bg-orange-50" },
  video: { icon: Film, className: "text-purple-500 bg-purple-50" },
  audio: { icon: Music, className: "text-green-500 bg-green-50" },
  file: { icon: File, className: "text-gray-500 bg-gray-100" },
};

export function FileGlyph({
  type,
  size = "md",
}: {
  type: FileKind;
  size?: "sm" | "md";
}) {
  const { icon: Icon, className } = TYPE_STYLES[type];
  const box = size === "md" ? "w-10 h-10 rounded-lg" : "w-8 h-8 rounded-lg";
  const glyph = size === "md" ? "w-5 h-5" : "w-4 h-4";

  return (
    <div className={`${box} ${className} flex items-center justify-center shrink-0`}>
      <Icon className={glyph} aria-hidden="true" />
    </div>
  );
}
