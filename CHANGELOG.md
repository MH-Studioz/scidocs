# Changelog

## [1.3.14] - 2026-12-15

### Fixed

- **An inline formula now copies with its sentence.** A formula inside a line of text was a picture in the PDF, so a copy of the page left a gap where the formula stood, and its Greek letters and math signs were lost. Each glyph of an inline formula is now real text in the KaTeX face the preview used, at the browser's own place, so a copy reads `Inline math such as ℏω(n + 1/2) must stay in the line, and a Greek α, β, γ …`. A stacked fraction keeps its bar and copies as `1/2`, and a formula that stands alone in a table cell copies too. A display formula is still a 4× raster, so it keeps its exact shape.

- **The KaTeX faces ship with the app** (`fonts/KaTeX_*.ttf`), so the export draws the same letter shapes offline.

- **The version is bumped** to 1.3.14 in the page, the cache name and the file names, so an old cache is dropped when the new one installs.

## [1.3.13] - 2026-12-14

### Fixed

- **A reload now loads the current app.** The offline cache answered with an old `app.js`, so the PDF export could stay on an earlier build after an update. The app's own files come from the network first now, and the saved copy answers only when there is no network.

- **The version is bumped** to 1.3.13 in the page, the cache name and the file names, so an old cache is dropped when the new one installs.

## [1.3.12] - 2026-12-12

### Fixed

- **The contents list no longer shows its numbers twice.** Each line read "1. 1 Section 1", because the list mark and the section number both appeared. The list mark is off now.

- **A table that runs onto the next page repeats its row of headings** in the PDF, so the columns stay named on every page.

## [1.3.11] - 2026-12-12

### Fixed

- **A long contents panel no longer leaves a blank first page.** A band taller than a page (the contents panel, a long table) is now cut to each page it crosses, so the text under it keeps its place instead of moving to the next page.

- **The page number sits a little higher**, inside the printable area of A4 and Letter paper.

## [1.3.10] - 2026-12-12

### Fixed

- **The PDF export now looks like the sheet.** It used to draw every word in a squeezed Helvetica, ran the lines into each other, lost the spaces in the copied text, dropped every formula and left the later pages blank. The paper's own faces (Palatino, Jakarta, JetBrains Mono) are embedded now, every word keeps the place the browser gave it, formulas are placed, and pages break between blocks.

### Added

- **Paper size for the export.** A picker next to **Export PDF** chooses A4 or Letter, and the choice is kept in this browser.

## [1.3.9] - 2026-11-26

### Fixed

- **Escape now cancels the on-sheet editor from anywhere inside it.** With focus on **Done** or **Cancel** the key previously did nothing; it is handled on the whole editor now, so it cancels, drops the draft and returns focus to the passage being edited.

## [1.3.8] - 2026-11-25

### Added

- **Keyboard access to on-sheet editing.** Every editable paragraph and heading is now a tab stop: **Tab** moves through them, **Enter** or **Space** opens the passage in place, and cancelling with **Esc** returns focus to that passage. Saving keeps the keyboard position too, so the next passage is one Tab away. Blocks that are read-only on the sheet stay out of the tab order.

### Accessibility

- Focused passages show a visible focus ring, and the blocks expose `aria-keyshortcuts="Enter"` so assistive technology can announce the shortcut.

## [1.3.7] - 2026-11-25

### Added

- **Edit prose on the sheet.** Double-click a paragraph or heading in the preview — or switch on **Edit sheet** in the preview header and click once — to edit that passage where it is rendered. **Done** (or Ctrl/Cmd + Enter) writes the change back to the `.tex` source, **Esc** cancels, and paragraphs inside lists, quotes and abstracts are editable too. Formulas, tables, captions and references stay read-only, so a rendered equation can never be flattened into text.

### Changed

- The renderer now records where every rendered paragraph and heading came from in the source, including comments and a preamble without `\begin{document}`, so an edit made on the sheet lands on the right line.

## [1.3.6] - 2026-11-25

### Added

- **Logic gates in the Symbol Lab.** A new **Logic & gates** group covers the seven gate operators — NOT `\neg`, AND `\land`, OR `\lor`, XOR `\oplus`, NAND `\uparrow` (Sheffer stroke), NOR `\downarrow` (Peirce arrow) and XNOR `\odot` — together with implication, biconditional, the negated-gate forms `\overline{A \land B}` and `\overline{A \lor B}`, equivalence, entailment and derivability. Search accepts `nand`, `xor`, `gate` and the command names.
- **Quantum gates.** A **Quantum gates** group adds identity, Hadamard, Pauli X/Y/Z, S, T, CNOT, CZ, SWAP, Toffoli, controlled-U, controlled phase, the three rotation gates and measurement, so circuit notation no longer needs hand-typed `\mathrm{…}` names.
- **Truth-table and Karnaugh-map blocks** in Document structures. The truth table is a ready 2-input `tabular`; the Karnaugh map is a 2-variable `array`. Both render in the preview and export like any other table or formula.

## [1.3.5] - 2026-11-22

### Fixed

- **A stray `\bibitem` no longer prints as raw LaTeX in the preview.** The command was already denied a reference number, but it still reached the page as literal `\bibitem{key}` text. `\bibitem` and `\newblock` are now dropped wherever they would render as prose, so the following words read normally while the warning still points at the misplaced command.

## [1.3.4] - 2026-11-22

### Fixed

- **A duplicated `\bibitem` key no longer earns a second reference number.** A document that declared the same key twice listed both entries, so the second row looked like reference 2 while `\cite` printed 1. Only the first `\bibitem` for a key is kept now, and the References list and the citation numbers agree again.
- **A stray `\bibitem` outside a `thebibliography` block is reported instead of becoming a reference.** The parser used to fall back to the whole document when it found no environment, so a lone `\bibitem` swallowed the text after it and took a reference number. Entries are now read only from inside a `thebibliography` block, and a `\bibitem` anywhere else raises a warning that points at the line; a citation that relied on it reports a missing entry.

## [1.3.3] - 2026-11-22

### Fixed

- **A document that carries its own bibliography now exports cleanly.** `\begin{thebibliography}{…}` with `\bibitem{key}` entries used to reach the preview as raw prose, with `\bibitem` and `\newblock` showing as text and citations printing `[?]` when no `.bib` library was loaded. The environment is now parsed in place: each `\bibitem` becomes an entry in the same numbered **References** list the `.bib` path produces, `\cite` resolves against those keys, and entries keep their emphasis and formulas. Reference numbers follow `\bibitem` order, every entry is listed even when nothing cites it, and `\bibitem[label]{key}` labels are used by `\citet`.
- A key known only to the `.bib` library is appended to that list in number order, so a mixed document never prints a citation number without a matching entry.
- The “Missing bibliography entry” hint now mentions defining the key with `\bibitem`.

## [1.3.2] - 2026-11-22

### Fixed

- **Export PDF now downloads a real PDF file.** The old export rasterized the whole page with html2pdf/html2canvas and could stall the tab indefinitely; the new exporter builds the document with jsPDF instead. Body text is real, selectable text with the page's fonts and colours, figures are embedded from their attached images, and formulas are rasterized from MathJax at 4× so inline and display math keep their shape. Every page gets its number and a running title.
- Inline formulas and the ∎ end-of-proof mark were dropped from the PDF, because the line splitter rebuilt words character by character and had no text for them.
- Text-only list items disappeared from the PDF — the generated References list lost its entries. A list item without element children is now drawn as a paragraph with its marker.
- A table could be split from its caption across a page break; the table is measured first and moves to the next page with its caption when they fit together. A figure likewise reserves room for its caption.
- A section number ran into its title (“1Results”).

### Changed

- html2pdf is no longer loaded. jsPDF 2.5.2 and MathJax 3.2.2 are loaded on demand and precached by the service worker, so export still works offline after the first use.

## [1.3.1] - 2026-11-21

### Fixed

- A macro used inside `$$…$$` was expanded as if it were prose, so a math-only body was wrapped a second time and leaked dollar signs. Display delimiters, `\[…\]` and `\(…\)` now switch math mode once, and the wrapped case renders as display math.

## [1.3.0] - 2026-11-21

### Added

- **Attached images.** `\includegraphics{file}` now renders the real image when it is attached to the project. The new **Images** dialog attaches PNG, JPEG, GIF or WebP files (12 per project, 1.5 MB each, 4 MB total), stores them as data URLs in the project record and honours `width=0.6\textwidth`-style options.
- **Theorem numbering.** Theorem-like blocks are numbered (`Theorem 1`, `Lemma 2`, …), including `\newtheorem` names, shared counters and `[section]` numbering; `\autoref` names the kind.
- **References and library travel with the document.** Backups and share links now carry the BibTeX library, saved snippets and project images, and merge them on import instead of overwriting.
- **Snippet tab stops.** A snippet body can mark several placeholders with `[[CURSOR]]`, `[[CURSOR:2]]`, `[[CURSOR:3]]`… After inserting, **Tab** and **Shift-Tab** walk the stops and clicking in the editor ends the walk. The fraction and binomial toolbar inserts now use two stops.
- **Document macros in prose.** Macros declared with `\newcommand`, `\def` (including parameters) or `\DeclareMathOperator` are expanded in text as well as math, and user-defined macros appear in `\` autocomplete. Optional-argument defaults and `\newenvironment` are supported.

### Fixed

- `\def\name#1#2{…}` definitions were not collected before; parameter text is now parsed, so parameterised `\def` macros expand.
- PDF export could stay stuck on “Rendering…” when the canvas renderer stalled. It now has a 30-second watchdog, a smaller render scale and a print-dialog fallback.

## [1.2.1] - 2026-11-20

### Changed

- **Bibliography parsing is memoized.** The BibTeX library is parsed once and reused until its text changes, instead of being re-parsed for every live-preview compile and every diagnostics pass. Rendering, citation numbering and exports are unchanged.

## [1.2.0] - 2026-11-20

### Added

- **Bibliography and citations.** Import or paste BibTeX in the new Bibliography panel; entries stay in this browser. The preview resolves `\cite`, `\citep`, `\citet`, `\citealp`, `\autocite`, `\parencite` and `\textcite`, numbers entries in citation order, appends a References list, and lists every citation plus the loaded library in the References tab.
- **`\cite` autocomplete.** Typing a key inside `\cite{…}` and pressing Ctrl/Cmd + Space suggests matching bibliography keys.
- **Missing-entry diagnostics.** A cited key without a bibliography entry is flagged in the preview, the Problems tab and the issue-count badge.
- **Find and replace in the editor.** Ctrl/Cmd + F opens find, Ctrl/Cmd + H opens replace with regex, case and whole-word options from the CodeMirror search addon; a Find button in the editor toolbar opens the same bar, which docks at the bottom of the editor so it never covers the first lines.
- **Tighter math export.** SVG and PNG now crop to the formula's measured bounding box instead of the preview panel, add a 14 px margin, offer a transparent-background option, and let PNG rasterize at 1×, 2× or 3×.

### Fixed

- Citation numbers skip keys that have no bibliography entry, so a missing `\cite` shows `[?]` instead of consuming a reference number.

## [1.1.0] - 2026-11-20

### Added

- **Problems & outline panel** with Problems, Outline and References tabs, an issue-count badge, line jumps, and a Recheck action.
- **One-click math diagnostics** in the syntax banner and Problems tab for wrapping commands outside math mode, balancing `\left`/`\right`, and removing nested display delimiters.
- **Snippet & macro library** with named snippets, autocomplete triggers, live math previews, editor-selection capture, insertion and deletion; snippets persist locally.
- **Cross-reference manager** that indexes sections, equations, figures, tables and labels, reports missing or duplicate labels, and resolves `\ref`, `\eqref`, `\autoref` and `\pageref` in the preview.
- **Copy and export math** from the current selection or line: normalized LaTeX, MathML, SVG and 2× PNG.

### Fixed

- Reference numbers now resolve correctly when a `\label` shares a line with `\begin{equation}` or `\section`, including labels inside `\begin{document}`.
- Banner **Fix** buttons now use a visible amber style instead of dark text on a dark background.
- Math PNG export now rasterizes through a data URL, avoiding blob-image restrictions for SVG documents with `foreignObject`.
- Math export trims unmatched `$` delimiters at either edge of a selection.

## [1.0.1] - 2026-11-20

### Fixed

- **Symbol Lab Inline math and Display math items** no longer double-wrap their contents. They previously produced `$$$$` in text and nested `$$` inside an equation.
- **Math symbols at delimiter boundaries** now add separation before or after an adjacent `$`, so an insertion cannot accidentally form a new `$$` display delimiter.
- **Empty inline and display wraps** now insert valid empty forms (`$ $` and `$$ $$`) instead of the ambiguous `$$` / `$$$$`.
- **Document blocks** such as sections, equations, tables, and lists are blocked inside math mode with a short notice instead of creating nested structures.
- **Document Cases** is treated as math content: it is wrapped in inline math when placed in text and inserted raw inside an existing math context.
- **The cursor between the two closing dollars of `$$…$$`** is now recognized as inside display math, preventing erroneous wrapping there.
- **Nested display delimiters** inside `equation`, `align`, or inline math are reported by the syntax banner with a **Go to line** action.
