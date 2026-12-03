# Accessibility

I want everyone preparing for AZ-400 to be able to read and get around these notes, including people who use a keyboard instead of a mouse, a screen reader, screen magnification, high zoom or any other assistive technology. This statement covers what the site does today, how it was last checked, where it still falls short, and how to tell me about a barrier.

> [!NOTE]
> **Target: [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/).** This is the goal that guides the work, not a claim of conformance. I checked the site against it myself, as described under [Latest Check](#-latest-check). It hasn't been audited by a third party.

---

## ✅ What's in Place

- **Keyboard:** every link and control works from the keyboard and shows a clear focus outline. A **Skip to content** link comes first on every page. The **Menu** button (on screens narrower than 1,180 pixels) and the **3 · Pipelines** dropdown say whether they're open, and **Esc** closes both. While the menu is closed, its links stay out of the Tab order. The floating **Home**, theme and **Back to top** buttons appear as soon as they take focus. Wide tables, code blocks and diagrams that scroll sideways can take keyboard focus, so you can scroll them with the arrow keys.
- **Screen readers:** each page declares its language and uses landmarks for the header, main navigation, main content and footer. The **On this page** outline, the exam retirement notice and the floating buttons sit in labelled regions, and icon-only buttons have text labels. Headings follow in order without skipping levels, and comparison tables have a header for every column.
- **Diagrams and images:** each diagram is named after the caption under it, so a screen reader announces what it shows. Images have alt text, and decorative images are hidden from screen readers.
- **Colour and contrast:** all text, including code highlighting, diagram labels and the home page banner, meets the WCAG AA contrast ratio of 4.5:1 in both the light and dark themes. Links in running text are underlined, and callouts use an emoji as well as a colour, so colour is never the only signal. On your first visit, the site matches your operating system's light or dark setting, and the theme button switches it.
- **Motion:** if your device asks for reduced motion, animations and smooth scrolling are turned off.
- **Zoom and small screens:** the layout reflows down to 320 pixels wide (the equivalent of 400% zoom) without the page scrolling sideways. The top navigation folds into a menu, and the **On this page** outline is hidden on narrower screens.
- **Print:** printing drops the navigation, the footer and the floating buttons.

## 🔍 Latest Check

**December 3, 2026.** I checked all 14 pages with [axe-core](https://github.com/dequelabs/axe-core) 4.14.1 against the WCAG 2.0, 2.1 and 2.2 Level A and AA rules and axe's best-practice rules. I checked both themes, at desktop width (1,280 pixels) and at 320 pixels, loading each page fresh in each theme and scanning only after every diagram had rendered. I also scanned every page with the menu drawer open, and with the **3 · Pipelines** dropdown open and the floating buttons showing.

axe can't measure text on gradients, in generated content or over diagram shapes, so I measured that text myself: the home page banner at 11 widths from 320 to 1,600 pixels, table headers, callout and code-block labels over the page's background gradient, and every diagram label. By hand, I also checked tab order and visible focus, tabbing backwards from the top of a page, that nothing hidden can take focus, reflow at 320 pixels, keyboard access to everything that scrolls sideways, and the markup for diagrams, tables, images and headings. The site has no search and no text fields.

The first pass, on the live site, found these WCAG failures:

- **Contrast (1.4.3):** white text on the home page banner (down to 1.95:1), white table headers in the dark theme (2.96:1), accent-coloured text such as callout titles, page labels, code-block labels, badges, pills and links on tinted backgrounds (1.51:1 to 4.43:1, mostly in the dark theme), muted grey text (4.39:1), and some diagram labels in the dark theme (2.5:1 to 4.43:1)
- **Use of colour (1.4.1):** links in running text stood out by colour alone
- **Reflow (1.4.10):** every page scrolled sideways at 320 pixels, because of the footer's link buttons and long code terms
- **Keyboard (2.1.1):** code blocks, and tables on small screens, that scroll sideways couldn't take focus
- **Focus visible (2.4.7):** the floating buttons took focus while invisible, and so did the closed menu's links on smaller screens
- **Non-text content (1.1.1):** diagrams had no accessible name
- **Name, role and value (4.1.2):** the Menu and **3 · Pipelines** buttons didn't say whether they were open
- **Content on hover or focus (1.4.13):** the **3 · Pipelines** dropdown couldn't be dismissed with **Esc**
- **Bypass blocks (2.4.1):** there was no skip link, and the home page had no main landmark

All of them were fixed, along with the best-practice issues: headings that skipped levels, unlabelled landmarks, content outside landmarks and empty table header cells. A re-check of the same pages, themes, widths and states found no violations. Every measured text now reaches at least 4.5:1: the banner at least 5.38:1 and diagram labels at least 5.04:1. No page scrolls sideways at 320 pixels.

Automated tools catch only part of what matters, so treat this as a self-assessment, not a guarantee.

## 💻 Supported Environments

The site is built for current versions of Microsoft Edge, Google Chrome, Mozilla Firefox and Apple Safari, on desktop and mobile. If something doesn't work with NVDA, JAWS, Narrator, VoiceOver, TalkBack or another assistive technology, treat it as a bug and report it.

## ⚠️ Known Limitations

- **Not yet tested by a screen-reader user.** The checks above are automated or done by keyboard. Nobody has yet worked through the notes with NVDA, JAWS or VoiceOver.
- **No automated check runs when the site is published,** so a later change could introduce a problem that stays until the next manual check.
- **Diagrams are drawn as images.** A screen reader gets each diagram's name from its caption, plus the explanation in the text around it, but it may not be able to follow the diagram's structure box by box.
- **Wide tables and code scroll sideways** on narrow screens rather than shrinking the text. You can scroll them with the keyboard, but it can still be awkward with a screen magnifier.
- **The menu doesn't move focus when it opens.** On smaller screens, the menu's links follow the site name in the Tab order.
- **English only.** The notes follow the English version of the exam and Microsoft's English documentation.

## 🐞 Reporting a Barrier

If something gets in your way, please [open an issue](https://github.com/marcogrimaldi29/az-400-study-notes-v2/issues/new?template=ISSUE_TEMPLATE.md), tick **Site bug** (or **Device issue** if it only happens on one device), and start the title with **"Accessibility:"**.

It helps to include:

- What you were trying to do, and what got in the way
- A link to the page or section
- Your device, operating system and browser
- Any assistive technology you use, with its version if you know it
- A screenshot or recording, only if you're comfortable sharing one

You never need to share anything about your own functional diversity, only what went wrong. If you can't use GitHub, send me a private message on [LinkedIn](https://www.linkedin.com/in/marco-grimaldi29/) instead, starting it with **"Accessibility: AZ-400 Study Notes v2"**.

## 🔄 What Happens Next

Barriers that stop you reading or moving around the notes come first, ahead of other site bugs and content suggestions. I maintain the site on my own, so fixes are best effort, as the [contributing guide](https://github.com/marcogrimaldi29/az-400-study-notes-v2/blob/main/.github/CONTRIBUTING.md) explains. If a fix will take a while, I'll suggest a workaround on the issue where there is one.

---

*Last reviewed: December 3, 2026.*
