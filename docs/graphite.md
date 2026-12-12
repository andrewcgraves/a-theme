# Graphite (reference only)

Graphite is the dark direction drawn next to Hairline during the Site Design Refresh (P-CIV-28).
Andrew chose Hairline, light only, and kept Graphite here as a reference. **Nothing in `dist/`
ships it**: no dark tokens, no `prefers-color-scheme` rules. If a dark mode is ever wanted, start
from these values.

Dark first, in the spirit of Linear: near-black layers told apart by hairlines, with a brighter
coral that reads on dark.

## Colour

| Role        | Hairline  | Graphite  | Note                                                   |
| ----------- | --------- | --------- | ------------------------------------------------------ |
| Ground      | `#ffffff` | `#0d0d0f` | The page.                                              |
| Surface     | `#fafafa` | `#141417` | Quiet fills: segmented track, current tab, hover.      |
| Raised      | `#ffffff` | `#1b1b1f` | Cards and panels. Graphite uses three layers, not one. |
| Line        | `#ececee` | `#25252a` | `border`                                               |
| Line strong | `#dcdce0` | `#34343b` | `border-strong`                                        |
| Ink         | `#111113` | `#ededf0` | Text and the primary fill.                             |
| Ink muted   | `#5b5b63` | `#a0a0ab` |                                                        |
| Ink faint   | `#a1a1aa` | `#5d5d67` | Placeholders and disabled text.                        |
| Coral       | `#e1665b` | `#ef7a6f` | Lifted on dark so it passes as text there.             |
| Primary     | `#111113` | `#ededf0` | Ink, inverted.                                         |
| Error       | `#b8473d` | `#f29086` |                                                        |

## Type and shape

The same as Hairline (sizes, weights, 32px controls, 6px fields, 10px cards, sentence case), with
one difference: Graphite sets reading text in Inter as well, where Hairline uses Open Sans.
Data (dates, times, ids) is monospace in both.
