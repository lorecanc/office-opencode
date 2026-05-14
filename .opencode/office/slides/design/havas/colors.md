---
trigger: always_on
---

# Color System

## 1. Global Color Tokens

| Token Name | Hex Code |
| --- | --- |
| `dk1` | `#000000` |
| `lt1` | `#FFFFFF` |
| `dk2` | `#640000` |
| `lt2` | `#FFDCDC` |
| `accent1` | `#E60000` |
| `accent2` | `#630000` |
| `accent3` | `#FF9596` |
| `accent4` | `#008596` |
| `accent5` | `#AAFA95` |
| `accent6` | `#318BF5` |

## 2. Custom Named Colors

| Name | Hex Code |
| --- | --- |
| `Azure Blue` | `#328CF5` |
| `BLANK` | `#FFFFFF` |
| `Cadmium Yellow` | `#FFDC32` |
| `Candy Pink` | `#F055FA` |
| `Deep Red` | `#280000` |
| `Dusk Blue` | `#008596` |
| `Electric Purple` | `#785AFA` |
| `Light Blue` | `#9BF5FC` |
| `Light Pink` | `#FFDCDC` |
| `Maroon` | `#640000` |
| `Navy Blue` | `#001C32` |
| `Petrol Blue` | `#145566` |
| `Pink` | `#FFBEBE` |
| `Salmon Pink` | `#FF9696` |
| `Seafoam Green` | `#00DCB9` |
| `Sky Blue` | `#69EBF8` |
| `Spring Green` | `#AAFA96` |

## 3. Theme Architecture

- Background Light: `#FFFFFF`
- Background Dark: `#640000`
- Text Primary: `#000000`
- Accent: `#E60000`
- Accent Secondary: `#630000`
- Border: `#D9D9D9`

## 4. CSS Implementation

```css
:root {
  --c-accent: #E60000;
  --c-accent-secondary: #630000;
  --c-bg: #FFFFFF;
  --c-text: #000000;
}
```
