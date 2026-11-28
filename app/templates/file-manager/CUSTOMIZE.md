# Customizing the File Manager template

A cloud drive interface with a persistent sidebar, grid/list views, search, shared files,
and a trash view. Every page is static React state; there is no backend.

## File map

| File | Purpose |
| --- | --- |
| `page.tsx` | Home route ("My Drive"): quick actions plus the full file grid/list. |
| `files/page.tsx` | "All Files" route with the same browser plus click-to-select details. |
| `shared/page.tsx` | "Shared with me" route: people sharing files and the shared file list. |
| `trash/page.tsx` | Trash route with restore-all, restore-one, and empty-trash actions. |
| `not-found.tsx` | 404 page inside the drive shell. |
| `layout.tsx` | Route metadata (title and description). |
| `_data.ts` | All content and types: files, shared files/people, trash items, storage numbers, nav base path. |
| `_components/template-chrome.tsx` | The shell: logo, sidebar navigation, storage meter, mobile drawer, back button. |
| `_components/file-browser.tsx` | Header, search, grid/list toggle, selection, and file rendering used by home and All Files. |
| `_components/file-visual.tsx` | Icon and color for each file type. |

## Edit content

1. Open `_data.ts`.
2. Change `FILE_ITEMS` for the main drive listing. Each entry needs `id`, `name`, `type`
   (`folder` / `image` / `document` / `video` / `audio` / `file`), `modified`, and `starred`.
   `size` is optional (omit it for folders) and `shared` marks an item as shared.
3. Shared entries are derived from `FILE_ITEMS`: add the item id to `SHARED_META` with an
   `owner`, `ownerEmail`, `permission`, and `sharedOn` date. Update `SHARED_PEOPLE` to match.
4. Edit `TRASH_ITEMS` for deleted files: `name`, `type`, `size`, `deleted`, `location`.
5. Adjust the storage numbers in `STORAGE` (`used` and `total`, in GB); the sidebar meter and
   label update automatically.
6. Page labels live in the pages themselves (breadcrumbs, section headings). Navigation labels
   and hrefs live in `NAV_ITEMS` in `_components/template-chrome.tsx`.
7. Quick action labels are in `QUICK_ACTIONS` at the top of `_components/file-browser.tsx`.
8. The brand name `CloudDrive` appears twice in `_components/template-chrome.tsx` (mobile drawer
   and desktop sidebar); the search placeholder and upload label live in
   `_components/file-browser.tsx`.

## Add another page

1. Create `app/templates/file-manager/<slug>/page.tsx` and wrap the content in
   `<TemplateChrome active="...">`.
2. Extend `TemplatePageKey` and `NAV_ITEMS` in `_components/template-chrome.tsx` so the new
   entry gets a link and an active state.
3. Keep links inside the template absolute and rooted at `/templates/file-manager`.

## Edit colors

The template uses blue as the accent on a gray canvas.

- Accent (buttons, active nav, storage meter, focus rings): `blue-500` / `blue-600` /
  `blue-50` in `_components/template-chrome.tsx`, `_components/file-browser.tsx`,
  `shared/page.tsx`, `trash/page.tsx`, and `not-found.tsx`.
- Per-type icon colors: the `TYPE_STYLES` map in `_components/file-visual.tsx`
  (folder blue, image pink, document orange, video purple, audio green, other gray).
- Canvas and panels: `bg-gray-50` for the page, `bg-white` for cards, `border-gray-200` for
  borders.

Search for `blue-` and change it to any Tailwind color family to re-theme the whole drive.

## Edit fonts

The template currently uses the default sans stack. To use a custom font:

1. In `app/templates/file-manager/layout.tsx`, load a font:

   ```tsx
   import { Inter } from "next/font/google";

   const inter = Inter({ subsets: ["latin"] });
   ```

2. Wrap the returned children in `<div className={inter.className}>{children}</div>`.
3. For a monospace UI detail (file sizes, dates), add `font-mono` to those specific labels.

## Notes

- All data is local component state, so restoring, starring, and sharing resets on reload.
- Links stay inside the template (`/templates/file-manager`, `/files`, `/shared`, `/trash`).
