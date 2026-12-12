// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useCompositionInput } from "@/lib/hooks/use-composition-input";

function CompositionInput({ onChange }: { onChange: (value: string) => void }) {
  const [value, setValue] = useState("");
  const inputProps = useCompositionInput(value, (nextValue) => {
    setValue(nextValue);
    onChange(nextValue);
  });

  return <input aria-label="composition input" {...inputProps} />;
}

afterEach(cleanup);

describe("useCompositionInput", () => {
  it("publishes only the committed composition value", () => {
    const onChange = vi.fn();
    render(<CompositionInput onChange={onChange} />);
    const input = screen.getByRole("textbox", { name: "composition input" });

    fireEvent.compositionStart(input);
    fireEvent.change(input, { target: { value: "bo" } });
    fireEvent.change(input, { target: { value: "boli" } });
    expect(input).toHaveValue("boli");
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.change(input, { target: { value: "玻璃" } });
    fireEvent.compositionEnd(input, { data: "玻璃" });
    expect(input).toHaveValue("玻璃");
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("玻璃");
  });

  it("continues handling normal input after composition ends", () => {
    const onChange = vi.fn();
    render(<CompositionInput onChange={onChange} />);
    const input = screen.getByRole("textbox", { name: "composition input" });

    fireEvent.compositionStart(input);
    fireEvent.change(input, { target: { value: "玻" } });
    fireEvent.compositionEnd(input, { data: "玻" });
    fireEvent.change(input, { target: { value: "玻璃" } });

    expect(input).toHaveValue("玻璃");
    expect(onChange).toHaveBeenLastCalledWith("玻璃");
  });
});
