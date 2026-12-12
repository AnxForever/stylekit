import { Activity, Dumbbell, Heart, type LucideProps } from "lucide-react";

import type { ProgramType } from "../_data";

const PROGRAM_ICONS = {
  Cardio: Activity,
  Strength: Dumbbell,
  Flexibility: Heart,
} satisfies Record<ProgramType, typeof Activity>;

export function ProgramIcon({ type, ...props }: { type: ProgramType } & LucideProps) {
  const Icon = PROGRAM_ICONS[type];
  return <Icon {...props} />;
}
