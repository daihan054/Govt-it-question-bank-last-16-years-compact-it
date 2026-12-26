# Shared UI components

Every repeated piece of markup in the old `app.js` / `app.css` has one component here. Build screens only from these, so the new site keeps the old look. A live gallery of every component and state is at `/dev/components` (source: `src/app/dev/components.tsx`); a FlashList demo with 600 question cards is at `/dev/list`.

## Rules for screen authors

- **Text**: never use a bare `<Text>`. Use `Txt` (or `Heading`, `Muted`, `B`). React Native Web does not inherit the body font, so `Txt` sets `font-bn`, the size, the colour and `line-height: 1.55` like the old `body`.
- **Overriding size/colour**: pass `size` / `tone` props (`size="text-[0.9rem]"`, `tone="text-mut"`), not extra `text-*` classes in `className`. Two `text-*` classes on one element fight by CSS order, not by className order.
- **Bold**: `b` prop or `<B>`; the layout loads Noto Sans Bengali 400 and 700 under one family, so bold is the real bold face.
- **Margins**: `Page` (and the header/footer of `ListPage`) render a block `div` on web, so vertical margins between siblings collapse like the old `<main>`. Inside a flex `View` they do not collapse.
- **Rows**: put buttons, pills and chips inside `Row`. Outside a `Row`, `Button`, `Pill` and `Chip` add `self-start` so they keep their content width (the old `inline-block`).
- **Scrolling**: the root layout no longer scrolls. Every screen returns `Page` (short pages) or `ListPage` (long lists: a topic's "all questions" list, search, history).
- **Animations**: in-page effects are CSS (`src/components/motion.css`: `lm-fade`, `lm-pop`, `lm-reveal`, `lm-slide-up`, `lm-pulse`) plus Tailwind `transition-*` classes, so they cost no JavaScript. Reanimated is used only by `Modal` and `SettingsDrawer`, which load it lazily (`overlays.tsx`).
- **Bundle**: never import `MarkdownView`, `overlays`, `ImageView` or `katexFonts` directly; go through `Markdown`, `Modal`, `SettingsDrawer`, `Image`. Metro moves a module shared by two lazy chunks into `__common`, which loads on every page.

## Components

| Component | Props | Replaces |
|---|---|---|
| `Txt` (`Txt.tsx`) | `size?` (class, default `text-[1rem]`), `tone?` (class, default `text-ink`), `b?`, `semi?`, `className?`, all `Text` props | body text |
| `B` | `children`, `className?` | `<b>` inside a `Txt` (inherits size/colour) |
| `Heading` | `level?: 1 \| 2`, `Txt` props | `h1` (1.35rem, mb 6px), `h2` (1.1rem) |
| `Muted` | `Txt` props | `.mut` (0.9rem, `--mut`) |
| `Row` (`Row.tsx`) | `between?`, `gap?` (class, default `gap-2.5`), `className?`, `View` props | `.row`, `.row.between` |
| `Page` (`Page.tsx`) | `children`, `wide?` (1280 px like `body.wide main`), `scrollRef?`, `ScrollView` props | `<main>` (980 px, padding 18px 14px, +90 px bottom room for the bar); fades in on mount |
| `Block` | `className?`, `children` | a block `div` on web (margin collapsing) |
| `ListPage` (`ListPage.tsx`) | FlashList props + `renderItem`, `header?`, `footer?`, `empty?`, `wide?`, `listRef?` | `<main>` for long lists; each item is centred at the page width |
| `Band` (`Band.tsx`) | `children` | `.band` |
| `Grid` (`Grid.tsx`) | `min?` (px, default 220), `gap?` (px, default 12), `fit?` (auto-fit instead of auto-fill), `className?`, `testID?` | `.grid` (220/12), `.tiles` (110/10 fit), `.heat` (150/8); real CSS grid on web |
| `Tile` (`Tile.tsx`) | `title`, `note?`, `href?` or `onPress?`, `done?` (green border + ✓ badge that pops in when it turns on), `doneLabel?`, `progress?` (0..1: an orange "● N%" badge while not done), `progressLabel?`, `children?`, `testID?` | `.tile`, `.tile.done`, `withTick()` |
| `DoneBadge` | `animate?` | `.tile.done::after` |
| `Card` (`Card.tsx`) | `className?`, `View` props | `.card` |
| `ScopeHistory` | `cover` (`{total, done, left, wrong?}` or null while loading; `done` = last answered correctly, `left` = wrong + untouched), `count`, `onLeft?`, `onDelete`, `label?` | `.card.scopehist` from `scopeHistory()`: correct/total meter, how many are untouched and wrong (`leftNote`), "ভুল ও বাকি N টি দিয়ে পরীক্ষা দিন" (`leftExam`), exam count and delete (`delScope`); nothing when no exam and nothing answered |
| `CoverBox`, `CoverMeter` | `full`, `children` / `label`, `cover` | `.card.scopehist` (green) and `.scopehist.part` (plain), with its label, % and meter; used by `ScopeHistory` and the result screen's `RetryCard` |
| `Button` (`Button.tsx`) | `variant?: 'default' \| 'primary' \| 'danger' \| 'expl' \| 'ok'`, `size?: 'md' \| 'sm' \| 'xs'`, `href?` (renders a link, like `a.btn`), `onPress?`, `disabled?`, `className?`, `textClassName?`, `Pressable` props | `button`, `.btn`, `.primary`, `.danger`, `.expl-btn`, `button.on-ok`; `sm` = `.t td.del button`, `xs` = `.subj .selall` |
| `TextLink` | `href`, `children`, `size?`, `className?` | plain `<a>` |
| `Pill` (`Pill.tsx`) | `tone?: 'default' \| 'warn' \| 'ok'`, `className?`, `testID?` | `.pill`, `.pill.warn`, `.pill.ok` |
| `Chip` | `count?`, `written?`, `onPress?`, `className?` | `.chip`, `.chip.w`, `.chip small` |
| `Star` (`Star.tsx`) | `on?`, `onPress?`, `title?` | `.star`, `.star.on` |
| `Table`, `Tr`, `Td` (`Table.tsx`) | `Table`: `className?`; `Tr`: `today?`; `Td`: `head?` (th), `del?` (right, 1 %), `muted?`, `bold?`, `flex?` (native only), `className?` | `table.t`, `tr.today`, `td.del`; a real `<table>` on web |
| `ProgressBar` (`ProgressBar.tsx`) | `value` (0..1), `className?`, `fill?` (bar colour class, `bg-blue`) | `.meter` + `<i style="width">`; animates to the value |
| `StatTiles` (`StatTiles.tsx`) | `items: { value, label }[]`, `className?` | `.tiles` |
| `QuestionCard` (`QuestionCard.tsx`) | `n`, `question`, `options`, `topicLabel?`, `conflict?`, `starred?` + `onToggleStar?`, `selected?` (exam mode), `reveal?` + `answer?` + `chosen?` (practice / result view), `onSelect?(i)`, `locked?`, `imageSizes?`, `after?` (fades in when it appears), `children?` | `card()`: `.q`, `.qhead`, options, `.after` |
| `OptionButton` | `letter`, `text`, `state?: 'sel' \| 'right' \| 'wrong'`, `onPress?`, `disabled?`, `imageSizes?` | `.opt`, `.opt.sel`, `.opt.right`, `.opt.wrong`, `.dot` |
| `optionState(i, {selected, answer, chosen, reveal})` | | the class logic in `card()` |
| `AnswerBlock` | `letter?`, `text?` (option markdown), `answerText?` (when there is no option), `onExplain?`, `explainBusy?`, `children?` (pills) | `answerBlock()`: `.expl` and its explanation button |
| `LETTERS` | | the five Bengali option letters from `app.js` |
| `QuestionNav` (`QuestionNav.tsx`) | `count`, `done(i)`, `onJump(i)` | `.nav` with numbered buttons, `.done` |
| `ExamBar` | `children` | `.exbar` (sticky on web) |
| `BottomBar`, `Timer` (`BottomBar.tsx`) | `BottomBar`: `children`; `Timer`: `children`, `low?` | `#bar`, `#timer`, `#timer.low`; slides up |
| `Modal` (`Modal.tsx`) | `visible`, `onClose`, `title?`, `children?`, `variant?: 'dialog' \| 'image'` | `modal()`, `.modal-bg`, `.modal`, `.modal.img`, `.modal-x`; centred dialog ≥ 600 px, bottom sheet below; closes on backdrop, ×, Escape |
| `preloadOverlays()` | | loads the Reanimated chunk ahead of time (the layout calls it when idle) |
| `SettingsDrawerProvider`, `useSettingsDrawer()` (`SettingsDrawer.tsx`) | `{ isOpen, open, close, toggle }` | `openSettingsDrawer()` / `closeSettingsDrawer()` |
| `SettingsDrawer` | `children?`, `title?` (default: the old drawer title), `visible?` + `onClose?` (default: the context) | `#settingsDrawer`, `.drawer-head`, `#settingsClose`, backdrop |
| `Skeleton`, `SkeletonText`, `SkeletonCard`, `SkeletonTiles` (`Skeleton.tsx`) | `Skeleton`: `width?`, `height?`, `radius?`; `SkeletonText`: `lines?`; `SkeletonCard`: `options?`; `SkeletonTiles`: `count?`, `min?` | `<p class="loading">` (the old loading text) |
| `Markdown` (`Markdown.tsx`) | `text`, `variant?: 'default' \| 'opt' \| 'expl'`, `imageSizes?: Record<'repo/…', [w, h]>`, `zoom?` (image click opens the lightbox; off for options) | `md()` and `<div class="md">`; plain text renders at once, anything else goes through the lazy `MarkdownView` (marked 18 + KaTeX, same renderer rules and math delimiters as `md()`) |
| `preloadMarkdown()` | | loads the markdown chunk ahead of time (the layout calls it when idle) |
| `isPlainText(text)` | | true when the text needs no markdown |
| `Image` (`Image.tsx`) | `src` (`repo/…` or URL), `size?: [w, h]`, `alt?`, `radius?`, `background?`, `maxWidth?`, `onPress?` | `.md img` outside markdown; reserves the box from `size`, so nothing jumps |
| `LightboxImage` | `src`, `alt?` | `img.light` |
| `Details` (`Details.tsx`) | `summary`, `children?`, `defaultOpen?`, `open?` + `onToggle?`, `boxed?` | `details`/`summary`; `boxed` = `.subj` |
| `Input`, `TextArea` (`Input.tsx`) | `TextInput` props + `number?` (90 px wide) / `rows?` | `input`, `input[type=number]`, `textarea` |
| `Check` | `type?: 'checkbox' \| 'radio'`, `checked`, `onChange(v)`, `label?` | `label` + checkbox / radio |
| `CourseItem` (`CourseItem.tsx`) | `title`, `note?`, `href?` or `onPress?`, `on?`, `done?` | `.citem`, `.citem.on`, `.citem.done .ctick` |
| `TopBar` (`TopBar.tsx`) | `onToggleTheme`, `onOpenSettings?` | `.top`, `.logo`, `nav`, `#theme`, `#gear` |
| `GestureRoot` | `style?`, `children` | `GestureHandlerRootView` on native, a plain `View` on web |

## Markdown details

- `MarkdownView.tsx` is an Expo DOM component (`'use dom'`). On web it renders inline; on native it runs in a web view.
- Image paths `repo/…` and `/repo/…` are rewritten to the old site's `/repo/` folder (`repoUrl`), links open in a new tab with `rel="noopener noreferrer"`, raw HTML is escaped (questions about HTML keep their tags).
- `imageSizes` keys are the paths as written in the Markdown without a leading slash (`repo/hand-note/images/x.png`). With a size the `<img>` gets `width`/`height`, so the page does not jump while it loads.
- KaTeX CSS comes from the `katex` package; its fonts are bundled as assets and registered by `katexFonts.ts`.
- `markdown.css` holds the `.md` styles from `app.css` and undoes Tailwind's preflight inside `.md` (lists, headings, `pre` size).
