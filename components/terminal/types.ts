export interface TerminalLine {
  type: "command" | "output" | "error" | "system";
  text: string;
}

export interface CommandDefinition {
  command: string;
  aliases?: string[];
  description: string;
  badge: string;
}
