# Customize this template

A three-pane email client: folder sidebar, message list, and reading view. Every screen draws from one TypeScript file, and all navigation uses in-project routes, so a change is a normal edit plus a rebuild.

## File map

| What you change | File |
| --- | --- |
| Messages, folders, labels, label colors | `app/templates/email-inbox/_data.ts` |
| Route keys and shared helpers (`emailHref`, `emailsInFolder`) | `app/templates/email-inbox/_data.ts` |
| Folder sidebar, mobile drawer, Compose button, project shell | `app/templates/email-inbox/_components/template-chrome.tsx` |
| Message list, search, unread/starred filters, star toggles | `app/templates/email-inbox/_components/message-list.tsx` |
| Reading view, attachments, reply box | `app/templates/email-inbox/_components/message-detail.tsx` |
| Compose form | `app/templates/email-inbox/_components/compose-form.tsx` |
| List + empty reading pane shared by folder routes | `app/templates/email-inbox/_components/folder-screen.tsx` |
| Home page | `app/templates/email-inbox/page.tsx` |
| Inbox with filters | `app/templates/email-inbox/inbox/page.tsx` |
| Single message | `app/templates/email-inbox/inbox/[id]/page.tsx` |
| Starred, Sent, Drafts, Archive, Trash | `app/templates/email-inbox/{starred,sent,drafts,archive,trash}/page.tsx` |
| Label view | `app/templates/email-inbox/label/[label]/page.tsx` |
| Compose page | `app/templates/email-inbox/compose/page.tsx` |
| 404 page | `app/templates/email-inbox/not-found.tsx` |
| Page title and description | `app/templates/email-inbox/layout.tsx` |

## Add or edit a message

Every message is one object in the `EMAILS` array in `_data.ts`:

```ts
{
  id: 8,
  from: "Sarah Chen",
  fromEmail: "sarah.chen@company.com",
  avatar: "SC",
  subject: "Kickoff notes",
  preview: "One line shown in the list under the subject.",
  body: "First paragraph.\n\nSecond paragraph.",
  time: "2:10 PM",
  date: "Feb 19, 2026",
  read: false,
  starred: false,
  labels: ["work"],
  hasAttachment: true,
  attachments: [{ name: "notes.pdf", size: "120 KB" }],
  folder: "inbox",
}
```

Rules that keep the template consistent:

- `id` must be unique. It becomes the route `/templates/email-inbox/inbox/<id>`, and `generateStaticParams` picks it up automatically.
- `folder` decides which folder lists the message: `"inbox"`, `"sent"`, `"drafts"`, `"archive"`, or `"trash"`. Starred is a saved view of inbox messages with `starred: true`, so it needs no folder value.
- `body` is plain text. Blank lines separate paragraphs and line breaks are preserved; Markdown is not parsed.
- `attachments` is what the reading view renders. Keep `hasAttachment` in sync so the paperclip icon in the list matches.
- `labels` must use names from `EMAIL_LABELS` (`dev`, `work`, `personal`) to get a colored chip. A new label needs an entry in `EMAIL_LABELS` with a unique `routeKey`, that key added to the `EmailLabelRouteKey` union, and a matching color in `LABEL_COLORS`; `generateStaticParams` then creates `/label/<name>`.
- `read: false` shows the message with the unread background and bold text; the list header counts these.

## Folders, counts, and routes

`EMAIL_FOLDERS` in `_data.ts` is the single source for the sidebar. Each entry is `{ key, label, count, href }`:

- `count` is the badge shown next to the folder, so update it when you add or remove messages.
- `href` points at a real route. If you rename a route folder, update the matching `href`.
- Folder icons come from `FOLDER_ICONS` in `_components/template-chrome.tsx`. Swap the lucide icon there.

The home page, Inbox, and every folder reuse `FolderScreen`, so all of them show the same list and the "Select an email to read" pane on desktop. Filtering, search, and star toggles are local component state and reset when you navigate.

## Compose and reply

Both compose and reply keep their draft text in local component state only; the Send button confirms in the UI and clears the form. To post to a real service later, replace `handleSubmit` in `_components/compose-form.tsx` and `sendReply` in `_components/message-detail.tsx` with your request.

## Colors

The template uses Tailwind utility classes only, so colors are edited where they appear:

- Surfaces: `bg-gray-50` page, `bg-white` panes, `border-gray-200` dividers, `bg-gray-100` search field.
- The accent is blue: `bg-blue-600`, `text-blue-600`, `bg-blue-50`, `focus:ring-blue-200`. Replacing `blue` with another Tailwind family restyles the Compose button, active folder, active filter, links, and Send buttons together.
- Avatars share one gradient: `from-blue-400 to-indigo-500` in `message-list.tsx` and `message-detail.tsx`.
- Label chip colors live in `LABEL_COLORS` in `_data.ts`; sidebar dot colors live in `EMAIL_LABELS`.
- The unread row tint is `bg-blue-50/50` on the list item wrapper.

## Fonts

The template inherits the app font stack and does not load a web font. To use your own, add `next/font/google` in `layout.tsx` and wrap the children:

```tsx
import { Inter } from "next/font/google";
import type { ReactNode } from "react";

const inter = Inter({ subsets: ["latin"] });

export default function EmailInboxLayout({ children }: { children: ReactNode }) {
  return <div className={inter.className}>{children}</div>;
}
```

The layout keeps the full-height shell together, so the wrapper should not add margins or padding.

## Before publishing

Replace the sample mail, the fake addresses, and the compose placeholders. Then check the home page, `/inbox`, `/inbox/1`, every folder, a label view, `/compose`, and an unknown id such as `/inbox/999` for the 404 page. Confirm the mobile folder drawer (the menu button in the list header) and the reply box at both narrow and wide widths.
