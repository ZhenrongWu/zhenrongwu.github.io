import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import { mockMatchMedia } from "../test/setup";

describe("ScrollToTop", () => {
  it.each([
    [false, "smooth"],
    [true, "instant"],
  ])("偏好減少動態為 %s 時以 %s 捲回頂端", async (reduceMotion, behavior) => {
    mockMatchMedia(reduceMotion);
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
    render(<ScrollToTop />, { wrapper: MemoryRouter });
    await userEvent.click(screen.getByRole("button", { name: "返回頁面頂部" }));
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior });
  });
});
