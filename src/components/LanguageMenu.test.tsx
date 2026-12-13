import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import LanguageMenu from "./LanguageMenu";

const renderAt = (pathname: string) =>
  render(
    <MemoryRouter initialEntries={[pathname]}>
      <LanguageMenu />
    </MemoryRouter>
  );

describe("LanguageMenu", () => {
  it.each([
    ["/about", "語言", "English", "/en/about"],
    ["/en/about", "Language", "中文", "/about"],
    ["/en/", "Language", "中文", "/"],
    ["/no-such-page", "語言", "English", "/en/"],
  ])("%s 的選單連到另一種語言的同一頁", async (pathname, button, language, href) => {
    const user = userEvent.setup();
    renderAt(pathname);
    await user.click(screen.getByRole("button", { name: button }));
    expect(screen.getByRole("link", { name: language })).toHaveAttribute("href", href);
  });

  it("按 Esc 收合並把焦點還給按鈕", async () => {
    const user = userEvent.setup();
    renderAt("/");
    const button = screen.getByRole("button", { name: "語言" });
    await user.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveFocus();
  });

  it("點選單外面時收合，點選單裡面時保持展開", async () => {
    const user = userEvent.setup();
    renderAt("/");
    const button = screen.getByRole("button", { name: "語言" });
    await user.click(button);
    await user.click(screen.getByText("中文"));
    expect(button).toHaveAttribute("aria-expanded", "true");
    await user.click(document.body);
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});
