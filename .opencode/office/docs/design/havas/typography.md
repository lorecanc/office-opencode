---
trigger: always_on
---

# Typography

## 1. Font Families & Usage

| Family | Variant | Usage | Style Rules |
| --- | --- | --- | --- |
| **Baikal Exp** | **Medium** | Display headlines: titles, cover pages. | Use for display/hero text. |
| **Baikal ExtraCond** | **SemiBold** | Headings: section titles, subtitles. | Use for h1-h2 headings. |
| **Baikal Normal** | **Regular, Italic, Medium, SemiBold, Bold** | Body copy: long text, paragraphs. | Use for body text. |

## 2. Font Files

| File | Family | Weight | Style |
| --- | --- | --- | --- |
| `BaikalExp-Medium.woff2` | Baikal Exp | 500 | normal |
| `BaikalExtraCond-SemiBold.woff2` | Baikal ExtraCond | 600 | normal |
| `BaikalNormal-Regular.woff2` | Baikal Normal | 400 | normal |
| `BaikalNormal-RegularItalic.woff2` | Baikal Normal | 400 | italic |
| `BaikalNormal-Medium.woff2` | Baikal Normal | 500 | normal |
| `BaikalNormal-SemiBold.woff2` | Baikal Normal | 600 | normal |
| `BaikalNormal-Bold.woff2` | Baikal Normal | 700 | normal |

All font files are in `fonts/` and embedded automatically in DOCX output.

## 3. CSS

```css
--font-display: 'Baikal Exp', sans-serif;
--font-heading: 'Baikal ExtraCond', sans-serif;
--font-body: 'Baikal Normal', sans-serif;
--font-mono: 'Courier New', monospace;
```

## 4. Fallback

If Baikal fonts are unavailable, fall back to system fonts:
- Display → 'Trebuchet MS', sans-serif
- Heading → 'Arial Narrow', sans-serif
- Body → 'Calibri', sans-serif
