import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Smoothly scrolls to a section by ID and notifies listeners so
 * scroll-triggered animations reveal the target section reliably.
 */
export function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (!element) return;

  window.dispatchEvent(new CustomEvent("section-navigate", { detail: { sectionId } }));
  element.scrollIntoView({ behavior: "smooth", block: "start" });
}