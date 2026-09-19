// Single source of truth for project glyphs so every surface renders the same icon.
const PROJECT_EMOJI: Record<string, string> = {
  speed: "⏱️",
  chart: "📈",
  mail: "📬",
  shield: "🛡️",
  book: "📚",
};

export function getProjectEmoji(icon: string): string {
  return PROJECT_EMOJI[icon] ?? "💬";
}
