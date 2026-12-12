# Customize the Social Feed template

A Three-column social feed built with the Next.js App Router, React state, and
Tailwind CSS utility classes. Posts, profiles, trends, and notifications all
render from one data module, so most edits happen in a single file.

## File map

```
app/templates/social-feed/
├── _data.ts                        Content, types, and small helpers
├── _components/
│   ├── avatar.tsx                  Initials avatar with a deterministic color
│   ├── post-card.tsx               Post card, engagement bar, post artwork
│   └── template-chrome.tsx         App shell: sidebars, mobile drawer, nav, shell state
├── layout.tsx                      Route metadata
├── page.tsx                        Home feed and composer
├── explore/page.tsx                Search, trending topics, suggested people
├── notifications/page.tsx          Activity list with read / unread state
├── bookmarks/page.tsx              Saved posts
├── profile/[handle]/page.tsx       Static profile route
├── profile/[handle]/profile-view.tsx  Profile UI, follow and edit state
├── not-found.tsx                   404 inside the same shell
└── CUSTOMIZE.md
```

## Edit content

- All post copy, authors, handles, timestamps, and engagement counts live in
  `initialPosts` in `_data.ts`. `liked`, `bookmarked`, and `reposted` set the
  starting state of each engagement button.
- People live in `PROFILES`. The first entry is the signed-in account and is
  also exported as `currentProfile`; it fills the composer avatar, the sidebar
  account row, and the default "Profile" nav link. Every entry generates a page
  at `/templates/social-feed/profile/<handle-without-@>` through
  `generateStaticParams`.
- `trendingTopics` and `suggestedUsers` drive the Explore page and the right
  sidebar. Trending rows link to `/templates/social-feed/explore#trend-<tag>`,
  so keep tag names unique if you add more.
- `initialNotifications` fills the notifications list. Add an entry with
  `read: false` to increase the unread badge shown across the shell.
- Route paths are centralized in `ROUTES` in `_data.ts`. If you rename the
  template folder, update `TEMPLATE_BASE` and the exported links follow.

## Change the accent color

The template uses the blue family (`blue-500`, `blue-600`, `blue-50`) for links,
buttons, the active nav item, and the unread badge. Replace those utility
classes with another Tailwind color family (for example `indigo`) in:

- `_components/template-chrome.tsx` - logo, active nav state, badge, follow
  buttons, "New Post".
- `_components/post-card.tsx` - comment and bookmark actions.
- `page.tsx` - composer and Post button.
- `profile/[handle]/profile-view.tsx` - profile banner and active tab.

The profile banner gradient (`from-blue-400 via-blue-500 to-purple-500`) and the
avatar palette in `_data.ts` (`avatarPalette`) are separate, so recolor them if
you change the accent.

## Change fonts and surfaces

Typography is inherited from the app's global font stack, so a different font
only needs a change in the root layout of the project that consumes the
template. Surfaces use `bg-gray-50` for the page, `bg-white` for the feed
column, and `bg-gray-100` for hover states and search fields; adjust those
utilities in `template-chrome.tsx` and the page files if you want a warmer or
darker shell.

## Behavior notes

- Home, Explore, Bookmarks, and profiles keep interaction state in local React
  state; nothing is persisted or sent to a server.
- Notification read state and the sidebar "Who to follow" state live in
  `TemplateChrome` and are shared with pages through `useSocialShell`, which is
  why the unread badge updates when you mark notifications as read.
- Every profile route is pre-rendered. Add a person to `PROFILES` to add a page;
  there is no runtime data fetching.
