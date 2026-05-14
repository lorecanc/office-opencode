---
trigger: always_on
---

# Color System

## 1. Global Color Tokens

| Token Name | Hex Code |
| --- | --- |
| `dk1` | `#000000` |
| `lt1` | `#FFFFFF` |
| `dk2` | `#44546A` |
| `lt2` | `#E7E6E6` |
| `accent1` | `#4472C4` |
| `accent2` | `#ED7D31` |
| `accent3` | `#A5A5A5` |
| `accent4` | `#FFC000` |
| `accent5` | `#5B9BD5` |
| `accent6` | `#70AD47` |

## 2. Theme Architecture

- Background Light: `#FFFFFF`
- Background Dark: `#44546A`
- Text Primary: `#000000`
- Accent: `#4472C4`
- Accent Secondary: `#ED7D31`
- Border: `#D9D9D9`

## 3. CSS Implementation

```css
:root {
  --c-accent: #4472C4;
  --c-accent-secondary: #ED7D31;
  --c-bg: #FFFFFF;
  --c-text: #000000;
}
```
