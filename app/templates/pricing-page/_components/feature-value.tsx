import { Check, X } from "lucide-react";

export function FeatureValue({
  value,
  highlighted,
}: {
  value: string | boolean;
  highlighted: boolean;
}) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className={`w-4 h-4 ${highlighted ? "text-emerald-400" : "text-emerald-500"}`} />
    ) : (
      <X className={`w-4 h-4 ${highlighted ? "text-gray-600" : "text-gray-300"}`} />
    );
  }
  return (
    <span className={`text-sm font-medium ${highlighted ? "text-white" : "text-gray-900"}`}>
      {value}
    </span>
  );
}
