import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatText = (input: string): string => {
  if (input === "*") return "All";

  // Replace underscores/dashes with space, then split camelCase, then capitalize
  return input
    .replace(/[_-]/g, " ") // snake_case or kebab-case to space
    .replace(/([a-z])([A-Z])/g, "$1 $2") // camelCase to space
    .replace(/\s+/g, " ") // collapse extra spaces
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
};
