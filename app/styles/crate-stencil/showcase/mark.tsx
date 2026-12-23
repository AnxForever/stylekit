import { HANDLING_MARKS, type HandlingMark } from "./handling-marks";

export function Mark({ name, className }: { name: HandlingMark; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" fill="currentColor" className={className}>
      <path fillRule="evenodd" d={HANDLING_MARKS[name].path} />
    </svg>
  );
}
