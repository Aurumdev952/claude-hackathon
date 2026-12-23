/** Request settings that depend on the model: Claude 5.5+ / Fable 5.1+ reject a forced tool choice (400). No model calls. */
import { describe, expect, it } from "vitest";
import { loadConfig, type Config } from "../src/config.js";
import { supportsForcedToolChoice } from "../src/llm/model.js";

const cfg = (provider: Config["provider"], model: string): Config => ({ ...loadConfig(), provider, model });

describe("supportsForcedToolChoice", () => {
  it.each([
    "claude-sonnet-5-5", "claude-opus-5-5", "claude-sonnet-5-6", "claude-opus-5-6",
    "claude-fable-5-1", "claude-fable-5-2", "claude-mythos-5-1", "claude-mythos-5-2",
  ])("is false for %s on the Anthropic provider", (model) => {
    expect(supportsForcedToolChoice(cfg("anthropic", model))).toBe(false);
  });

  it.each(["claude-sonnet-5", "claude-opus-5", "claude-opus-4-8", "claude-fable-5", "claude-haiku-5-5"])(
    "is true for %s, which accepts a forced tool choice", (model) => {
      expect(supportsForcedToolChoice(cfg("anthropic", model))).toBe(true);
    });

  it.each([
    ["openrouter", "deepseek/deepseek-v4.1-flash"],
    ["openai-compatible", "claude-opus-5-6"],
  ] as const)("is true for the %s provider (%s)", (provider, model) => {
    expect(supportsForcedToolChoice(cfg(provider, model))).toBe(true);
  });
});
