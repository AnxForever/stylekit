import { avatarColor } from "../_data";

export function Avatar({
  initials,
  className,
}: {
  initials: string;
  className: string;
}) {
  return (
    <div
      className={`rounded-full ${avatarColor(initials)} flex items-center justify-center text-white font-bold shrink-0 ${className}`}
    >
      {initials}
    </div>
  );
}
