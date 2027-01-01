// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DiffusionLab } from "@/app/experiments/diffusion/_content";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("does not start a diffusion request when Enter confirms an IME candidate", async () => {
  const fetchMock = vi.fn(async () => new Response('{"i":0,"text":"done"}\n'));
  vi.stubGlobal("fetch", fetchMock);
  render(<DiffusionLab />);
  await screen.findByRole("button", { name: "开始去噪" });
  expect(fetchMock).toHaveBeenCalledTimes(1);
  const input = screen.getByLabelText("换成你自己的句子");
  fireEvent.change(input, { target: { value: "测试" } });
  fireEvent.keyDown(input, { key: "Enter", isComposing: true });
  fireEvent.keyDown(input, { key: "Enter", keyCode: 229 });
  expect(fetchMock).toHaveBeenCalledTimes(1);
  fireEvent.keyDown(input, { key: "Enter" });
  await screen.findByRole("button", { name: "开始去噪" });
  expect(fetchMock).toHaveBeenCalledTimes(2);
});
