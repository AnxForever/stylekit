# Customize Chat Messaging

A multi-page chat shell: a persistent conversation sidebar plus a thread area.
Everything is static data and local React state — there is no backend.

## File map

```
app/templates/chat-messaging/
  layout.tsx                    Metadata for the whole template
  page.tsx                      Home route: sidebar + the default conversation
  messages/[handle]/page.tsx    One full conversation per chat handle
  contacts/page.tsx             Contact directory with local search
  not-found.tsx                 404 inside the chat shell
  _data.ts                      Types and all mock content (chats, contacts, calls)
  _components/template-chrome.tsx  Sidebar shell, settings modal, template back button
  _components/chat-thread.tsx      Message header, bubbles, and the composer
```

## Edit content

All copy lives in `_data.ts`:

- `CHATS` — conversations shown in the sidebar. Each entry needs a unique
  `handle`; that value becomes the URL `/templates/chat-messaging/messages/<handle>`
  and is used by `generateStaticParams`, so adding an entry creates a route.
  `lastMessage`, `time`, `unread`, and `online` feed the list preview.
- `messages` inside a chat — the initial thread bubbles. `sender: "me"` renders
  the indigo bubble on the right, `"them"` renders the white bubble on the left.
  `read` picks the single or double check mark.
- `CONTACTS` — the directory page and the sidebar Contacts tab. Set `chatHandle`
  to an existing chat handle to show a "Message" link; leave it out for people
  who have no thread yet.
- `CALL_HISTORY` — entries for the sidebar Calls tab.
- `DEFAULT_CHAT_HANDLE` — the conversation shown on the home route.

Text sent from the composer is appended to local state in
`_components/chat-thread.tsx` only. Recent-message previews in the sidebar stay
static by design; update them in `_data.ts` if you want them to match.

## Edit colors

The template uses Tailwind utility classes, so there is no config file to edit.
The accent is indigo:

- `_components/template-chrome.tsx` — active tab text (`text-indigo-600`),
  underline (`bg-indigo-500`), unread badges, selected row (`bg-indigo-50`),
  settings switches, and stat numbers.
- `_components/chat-thread.tsx` — outgoing bubble background
  (`bg-indigo-500`), send button, and message text tint.
- `contacts/page.tsx` — search focus ring (`ring-indigo-200`) and the
  "Message" button (`bg-indigo-50 text-indigo-600`).
- Avatar tiles and the settings profile chip use
  `bg-gradient-to-br from-indigo-400 to-purple-500`. The same gradient appears
  in the sidebar chat list, the contacts list, and the call history; replace it
  in each spot or put a shared class in a small component.

Pick a different Tailwind hue (for example `emerald` or `rose`) and keep the
same shade steps to preserve contrast.

## Edit fonts

The template inherits the site typography. To give it its own typeface, import a
font in `layout.tsx` with `next/font/google` and apply it to the wrapper:

```tsx
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
// <div className={inter.className}>{children}</div>
```

Wrap `children` in a `div` with the font class, or put the class on the chat root
inside `template-chrome.tsx`.

## Navigation notes

- The sidebar shows on the home route; conversation and directory routes show
  the thread area on small screens and both panes from `md` up.
- Every conversation list item links to its `messages/<handle>` route and gets
  `aria-current="page"` when active.
- The chevron in the thread header returns to
  `/templates/chat-messaging`.
