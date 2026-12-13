import { describe, it, expect } from "vitest";
import { nextTypingStep, type TypingState } from "./typingStep";

const speeds = { typingSpeed: 1, deletingSpeed: 2, delayBetween: 3, delayBeforeType: 4 };
const sequence = ["甲乙", "丙"];

describe("nextTypingStep", () => {
  it("逐字刪除、換下一個字串再逐字輸入，最後回到第一個字串", () => {
    let state: TypingState = { index: 0, text: "甲乙", isDeleting: false };
    const steps: [string, number][] = [];
    for (let i = 0; i < 8; i++) {
      const next = nextTypingStep(state, sequence, speeds);
      state = next.state;
      steps.push([state.text, next.delay]);
    }
    expect(steps).toEqual([
      ["甲乙", 3],
      ["甲", 2],
      ["", 4],
      ["丙", 3],
      ["", 4],
      ["甲", 1],
      ["甲乙", 3],
      ["甲", 2],
    ]);
  });
});
