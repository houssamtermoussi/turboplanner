export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export const TASK_STATUS_LABELS = {
  TODO: "À faire",
  IN_PROGRESS: "En cours",
  DONE: "Terminé",
} as const;

export type TaskStatusKey = keyof typeof TASK_STATUS_LABELS;
