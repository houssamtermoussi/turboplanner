export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export type TaskStatusKey = "TODO" | "IN_PROGRESS" | "DONE";
