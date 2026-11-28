# Customize the CookBook template

A warm recipe site: a featured dish and category-filtered grid on the home page, a full
index, a page per recipe, and a kitchen story page.

## File map

```
app/templates/recipe-cooking/
  _data.ts                        All content: site details, categories, recipes, about copy
  _components/
    template-chrome.tsx           Header, mobile menu, footer, shared page state
    recipe-chrome-state.tsx       Context: active category, saved recipes, mobile menu
    category-list.tsx             Category buttons used in the sidebar and mobile menu
    recipe-browser.tsx            Desktop sidebar + recipe grid with save hearts
    dish-illustration.tsx         CSS-drawn plate illustrations for each recipe
    save-recipe-button.tsx        Bookmark toggle on a recipe page
  layout.tsx                      Segment metadata, static rendering
  page.tsx                        Home: featured recipe + grid
  recipes/page.tsx                Full recipe index
  recipes/[slug]/page.tsx         Recipe detail (ingredients, steps, times, tips)
  about/page.tsx                  Story, kitchen principles, contact
  not-found.tsx                   404 page inside the template chrome
```

## Edit content

All copy lives in `_data.ts`.

- `RECIPE_SITE` — name, base path, metadata description, contact block (email, location, hours).
- `RECIPE_CATEGORIES` — sidebar filter names and the counts shown beside them. The first entry
  must stay `"All Recipes"`; it is the default selection.
- `FEATURED_RECIPE` — the hero card on the home page. It is also a normal recipe page, reachable
  at `/recipes/<slug>`.
- `RECIPES` — the grid recipes on the home page. `ALL_RECIPES` adds the featured recipe for the
  index and recipe pages; do not remove it.
- `ABOUT_STORY`, `KITCHEN_PRINCIPLES` — the about page.

Each recipe needs `slug`, `title`, `category` (must match a category name), `description`,
`prepTime`, `cookTime`, `servings`, `difficulty`, `rating`, `reviews`, `gradient`, `dish`,
`ingredients`, `steps`, and `tips`. `dish` selects one of the illustrations in
`_components/dish-illustration.tsx` (`salmon`, `risotto`, `caesar`, `tiramisu`, `tomyum`,
`wellington`, `bruschetta`); `gradient` is the Tailwind gradient behind it.

New slugs are picked up automatically: `recipes/[slug]/page.tsx` builds its routes from
`ALL_RECIPES` through `generateStaticParams`.

## Change colors

The palette is inline Tailwind utility classes, not a config file.

- Page background: `bg-[#fffbf7]` in `_components/template-chrome.tsx`.
- Accent: `orange-500` / `orange-600` / `orange-50` for the logo tile, active category, icons,
  tips panel, and links.
- Card gradients: the `gradient` field of each recipe in `_data.ts`.
- Footer, header, and borders use `gray-100` to `gray-400` with `border-gray-200/60`.

Search for the accent classes across the folder to recolor the whole template, or swap
`orange` for `amber` or `rose` to warm it further.

## Change fonts

The template uses the app's default sans stack. To give it a voice, load a font with
`next/font/google` in `layout.tsx` and apply its `className` to a wrapper element:

```tsx
import { Fraunces } from "next/font/google";

const display = Fraunces({ subsets: ["latin"], weight: ["600", "700"] });
```

Then add `${display.className}` to the heading elements you want to change, or to the outer
`<div>` inside `TemplateChrome` for the whole site. Keep body copy on the default sans so the
recipe steps stay readable.

## Notes

- Saved recipes and the active category are client-side state only; nothing is stored or sent
  anywhere. A reload clears the saved list.
- The header search field is presentational; filtering is done with the category list.
- Every link inside the template points at a real route under `/templates/recipe-cooking`.
