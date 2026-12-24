import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import About from "./About";
import { skills, tools } from "../data/about";

describe("About 圖示", () => {
  it("圖示只是裝飾，輔助技術只讀到旁邊的名稱", () => {
    render(
      <MemoryRouter>
        <About />
      </MemoryRouter>
    );
    expect(screen.queryAllByRole("img")).toHaveLength(0);
    for (const { name } of [...skills, ...tools]) {
      expect(screen.getAllByText(name, { selector: "p" }).length).toBeGreaterThan(0);
    }
  });
});
