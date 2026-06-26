import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getAccentClasses(color: string) {
  const map: Record<string, { bg: string; text: string; border: string; glow: string; dot: string }> = {
    lavender: {
      bg: "bg-lavender/10",
      text: "text-lavender",
      border: "border-lavender/20",
      glow: "shadow-glow-lavender",
      dot: "bg-lavender",
    },
    blue: {
      bg: "bg-baby-blue/10",
      text: "text-baby-blue",
      border: "border-baby-blue/20",
      glow: "shadow-glow-blue",
      dot: "bg-baby-blue",
    },
    pink: {
      bg: "bg-pink/10",
      text: "text-pink",
      border: "border-pink/20",
      glow: "shadow-glow-pink",
      dot: "bg-pink",
    },
    mint: {
      bg: "bg-mint/10",
      text: "text-mint",
      border: "border-mint/20",
      glow: "shadow-glow-mint",
      dot: "bg-mint",
    },
  };
  return map[color] ?? map.lavender;
}

export function getStageColor(stage: string) {
  const map: Record<string, string> = {
    Applied: "text-baby-blue bg-baby-blue/10 border-baby-blue/20",
    Interview: "text-mint bg-mint/10 border-mint/20",
    Offer: "text-lavender bg-lavender/10 border-lavender/20",
    Rejected: "text-pink bg-pink/10 border-pink/20",
  };
  return map[stage] ?? "text-muted-foreground bg-muted border-border";
}

export function daysUntil(dateStr: string): number {
  const now = new Date();
  const target = new Date(dateStr);
  const diff = target.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
