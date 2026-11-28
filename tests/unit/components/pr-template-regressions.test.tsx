// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/en/templates/yohaku-blog/about",
  useRouter: () => ({ push: vi.fn(), back: vi.fn() }),
}));
vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: ReactNode; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));
vi.mock("@/lib/i18n/context", () => ({
  useI18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/lib/analytics/events", () => ({ trackEvent: vi.fn() }));

import ChatMessagingLayout from "@/app/templates/chat-messaging/layout";
import { ChatThread } from "@/app/templates/chat-messaging/_components/chat-thread";
import { useMessages } from "@/app/templates/chat-messaging/_components/messages-context";
import { CHATS, type Chat } from "@/app/templates/chat-messaging/_data";
import { groupByYear, POSTS } from "@/app/templates/yohaku-blog/_data";
import { TemplateChrome } from "@/app/templates/yohaku-blog/_components/template-chrome";
import { TemplateBackButton } from "@/components/templates/template-back-button";
import pastelPreview from "@/lib/style-preview/styles/pastel-ui";
import editorialPreview from "@/lib/style-preview/styles/mobile-editorial";
import utilityPreview from "@/lib/style-preview/styles/soft-utility";

afterEach(cleanup);

function conversation(chat?: Chat) {
  return (
    <ChatMessagingLayout>
      {chat ? <ChatThread key={chat.handle} chat={chat} /> : <p>Contact directory</p>}
    </ChatMessagingLayout>
  );
}

function compose(text: string) {
  fireEvent.change(screen.getByRole("textbox", { name: "Message" }), { target: { value: text } });
}

describe("chat messages across template navigation", () => {
  it("retains sent messages per handle across threads and contacts without leaking drafts", () => {
    const [firstChat, secondChat] = CHATS;
    const { rerender } = render(conversation(firstChat));

    compose("  Sent to the first chat  ");
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getByText("Sent to the first chat")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue("");
    compose("Unsent first draft");

    rerender(conversation(secondChat));
    expect(screen.queryByText("Sent to the first chat")).not.toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue("");
    compose("Sent to the second chat");
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Message" }), { key: "Enter" });
    compose("Unsent second draft");

    rerender(conversation());
    expect(screen.getByText("Contact directory")).toBeInTheDocument();
    rerender(conversation(firstChat));
    expect(screen.getByText("Sent to the first chat")).toBeInTheDocument();
    expect(screen.queryByText("Sent to the second chat")).not.toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue("");
    expect(screen.getByText(firstChat.messages[0].text)).toBeInTheDocument();

    rerender(conversation(secondChat));
    expect(screen.getByText("Sent to the second chat")).toBeInTheDocument();
    expect(screen.queryByText("Sent to the first chat")).not.toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue("");
  });

  it("keeps blank, shift-enter, and IME input from sending prematurely", () => {
    const { rerender } = render(conversation(CHATS[0]));
    const input = screen.getByRole("textbox", { name: "Message" });
    compose("   ");
    fireEvent.keyDown(input, { key: "Enter" });
    expect(screen.queryByRole("button", { name: "Send message" })).not.toBeInTheDocument();

    compose("Composing a message");
    fireEvent.keyDown(input, { key: "Enter", shiftKey: true });
    fireEvent.keyDown(input, { key: "Enter", isComposing: true });
    fireEvent.keyDown(input, { key: "Enter", keyCode: 229 });
    expect(input).toHaveValue("Composing a message");
    fireEvent.keyDown(input, { key: "Enter" });
    expect(input).toHaveValue("");

    rerender(conversation(CHATS[1]));
    rerender(conversation(CHATS[0]));
    expect(screen.getAllByText("Composing a message")).toHaveLength(1);
  });

  it("appends batched sends without dropping messages or reusing fixture IDs", () => {
    function BatchSender() {
      const { sentMessagesByHandle, sendMessage } = useMessages();
      return (
        <>
          <button onClick={() => {
            sendMessage(CHATS[0].handle, "first");
            sendMessage(CHATS[0].handle, "second");
            sendMessage(CHATS[1].handle, "other");
            sendMessage(CHATS[0].handle, "   ");
          }}>Send batch</button>
          <output data-testid="messages">{JSON.stringify(sentMessagesByHandle)}</output>
        </>
      );
    }
    render(<ChatMessagingLayout><BatchSender /></ChatMessagingLayout>);
    fireEvent.click(screen.getByRole("button", { name: "Send batch" }));
    const messages = JSON.parse(screen.getByTestId("messages").textContent ?? "{}") as Record<string, Array<{ id: number; text: string }>>;
    expect(messages[CHATS[0].handle].map((message) => message.text)).toEqual(["first", "second"]);
    expect(messages[CHATS[1].handle].map((message) => message.text)).toEqual(["other"]);
    const sentIds = Object.values(messages).flat().map((message) => message.id);
    expect(new Set(sentIds).size).toBe(3);
    const fixtureIds = CHATS.flatMap((chat) => chat.messages.map((message) => message.id));
    expect(sentIds.every((id) => !fixtureIds.includes(id))).toBe(true);
  });
});

describe("Yohaku Node 20.9-compatible year grouping", () => {
  it("works without Object.groupBy and preserves the input order within each year", () => {
    const original = Object.getOwnPropertyDescriptor(Object, "groupBy");
    Reflect.deleteProperty(Object, "groupBy");
    try {
      const items = [POSTS[1], POSTS[3], POSTS[0], POSTS[4]];
      const groups = groupByYear(items);
      expect(groups["2026"]).toEqual([POSTS[1], POSTS[0]]);
      expect(groups["2025"]).toEqual([POSTS[3], POSTS[4]]);
      expect(groups["2026"]?.[0]).toBe(POSTS[1]);
      expect(items).toEqual([POSTS[1], POSTS[3], POSTS[0], POSTS[4]]);
    } finally {
      if (original) Object.defineProperty(Object, "groupBy", original);
    }
  });

  it("keeps the null-prototype grouping contract for empty and special keys", () => {
    expect(Object.keys(groupByYear([]))).toEqual([]);
    const items = [
      { ...POSTS[0], year: "__proto__" },
      { ...POSTS[1], year: "constructor" },
      { ...POSTS[2], year: "__proto__" },
    ];
    const groups = groupByYear(items);
    expect(Object.getPrototypeOf(groups)).toBeNull();
    expect(Object.keys(groups)).toEqual(["__proto__", "constructor"]);
    expect(groups["__proto__"]).toEqual([items[0], items[2]]);
    expect(groups["constructor"]).toEqual([items[1]]);
  });
});

describe("Yohaku mobile template controls", () => {
  it("leaves the existing top-right placement unchanged by default", () => {
    const { container } = render(<TemplateBackButton variant="dark" />);
    expect(container.firstElementChild).toHaveClass("fixed", "top-3", "right-4");
    expect(container.firstElementChild?.className).not.toContain("bottom-");
    expect(screen.getByRole("link", { name: "templates.download" })).toHaveAttribute("href", "/api/templates/yohaku-blog/download");
  });

  it("supports a separate document-flow toolbar without overlaying template controls", () => {
    const { container } = render(<TemplateBackButton position="inline" />);
    expect(container.firstElementChild).toHaveClass("flex", "justify-end");
    expect(container.firstElementChild).not.toHaveClass("fixed", "top-3", "right-4");
    for (const control of [screen.getByRole("button"), screen.getByRole("link")]) {
      expect(control).toHaveClass("min-h-11", "min-w-11");
    }
  });

  it("opts Yohaku into bottom controls with safe-area space and 44px targets", () => {
    const { container } = render(<TemplateChrome active="about"><p>About content</p></TemplateChrome>);
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("aria-current", "page");
    expect(container.firstElementChild).toHaveClass("pb-[calc(5rem+env(safe-area-inset-bottom))]", "md:pb-0");
    const back = screen.getByRole("button", { name: "templates.backToList" });
    const download = screen.getByRole("link", { name: "templates.download" });
    expect(back.parentElement).toHaveClass("bottom-[calc(1rem+env(safe-area-inset-bottom))]", "md:bottom-auto", "md:top-3");
    expect(back.parentElement).not.toHaveClass("top-3");
    for (const control of [back, download]) {
      expect(control).toHaveClass("min-h-11", "min-w-11");
    }
  });
});

describe("fictional bilingual cover brands", () => {
  it.each([
    { preview: pastelPreview, zh: "桃桃小圈", en: "PEACH CIRCLE", old: /粉彩应用风|PASTEL APP UI/ },
    { preview: editorialPreview, zh: "纸间周刊", en: "PAPER DAYS", old: /MOBILE EDITORIAL/ },
    { preview: utilityPreview, zh: "小步清单", en: "SMALL STEPS", old: /柔和工具风|Soft Utility/ },
  ])("uses product copy, not the style name, for $en", ({ preview, zh, en, old }) => {
    const { rerender } = render(<>{preview.coverPreview({ locale: "zh" })}</>);
    expect(screen.getByText(zh)).toBeInTheDocument();
    expect(screen.queryByText(old)).not.toBeInTheDocument();
    rerender(<>{preview.coverPreview({ locale: "en" })}</>);
    expect(screen.getByText(en)).toBeInTheDocument();
    expect(screen.queryByText(old)).not.toBeInTheDocument();
    rerender(<>{preview.coverPreview()}</>);
    expect(screen.getByText(en)).toBeInTheDocument();
  });

  it("gives the utility cover a sized container and compact rules without clipping tasks", () => {
    const { container } = render(<div style={{ width: 160, height: 160 }}>{utilityPreview.coverPreview({ locale: "en" })}</div>);
    const cover = container.firstElementChild?.firstElementChild;
    expect(cover).toHaveClass("h-full", "w-full");
    expect(cover).toHaveStyle({ containerType: "size", containerName: "soft-utility-cover" });
    expect(container.querySelector("style")?.textContent).toContain("@container soft-utility-cover (max-height: 260px)");
    expect(container.querySelector("style")?.textContent).toContain("(max-width: 180px) or (max-height: 180px)");
    expect(container.querySelector("style")?.textContent).not.toMatch(/overflow\s*:\s*hidden/);
    for (const task of ["Morning review", "Invoice #204", "Weekly plan"]) {
      expect(screen.getByText(task)).toBeInTheDocument();
    }
  });
});
