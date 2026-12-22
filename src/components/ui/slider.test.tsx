import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { expect, it, vi } from "vitest";
import { Slider } from "@/components/ui/slider";

function Progress({ onCommit }: { onCommit: (value: number) => void }) {
  const [value, setValue] = useState(200);
  return (
    <Slider
      aria-label="播放进度"
      value={value}
      max={1000}
      step={10}
      onValueChange={setValue}
      onValueCommitted={onCommit}
    />
  );
}

it("让键盘用户找到进度滑块并提交新的播放位置", async () => {
  const commit = vi.fn<(value: number) => void>();
  // Base UI needs a nonzero control width to position the thumb; jsdom has no layout.
  using _rect = vi
    .spyOn(HTMLElement.prototype, "getBoundingClientRect")
    .mockReturnValue(new DOMRect(0, 0, 160, 16));
  render(<Progress onCommit={(value) => commit(value)} />);
  const slider = await screen.findByRole("slider", { name: "播放进度" });
  expect(screen.getAllByRole("slider")).toHaveLength(1);
  fireEvent.keyDown(slider, { key: "ArrowRight" });
  expect(slider.getAttribute("aria-valuenow")).toBe("210");
  expect(commit).toHaveBeenCalledOnce();
  expect(commit.mock.calls[0]?.[0]).toBe(210);
});
