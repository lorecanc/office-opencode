---
trigger: always_on
---


# 📘 Color System & Interaction Guide

Questa guida definisce le **uniche combinazioni ammesse** tra colore di sfondo (Background) e colori in primo piano (Foreground: testo, icone, bordi).

## 1. Global Color Tokens

Definizione delle variabili primitive.

| Token Name | Hex Code |
| --- | --- |
| `Brand Red` | `#e60000` |
| `Black` | `#000000` |
| `White` | `#ffffff` |
| `Pale Pink` | `#ffdcdc` |
| `Soft Pink` | `#ff9696` |
| `Dark Red` | `#640000` |
| `Teal` | `#008596` |
| `Deep Maroon` | `#280000` |
| `Bright Cyan` | `#69ebf8` |
| `Deep Teal` | `#145566` |
| `Midnight` | `#001c32` |

---

## 2. Regole di Interazione (Background vs Foreground)

Ogni riga rappresenta un **contesto di sfondo** e i colori che sono **permessi** al suo interno.

### A. Base / Construction Colors

Questi sono i colori strutturali principali.

| Sfondo (Background) | Colori Permessi (Foregrounds) |
| --- | --- |
| **Brand Red** (`#e60000`) | `White`, `Black`, `Pale Pink` |
| **Black** (`#000000`) | `White`, `Brand Red`, `Pale Pink` |
| **White** (`#ffffff`) | `Black`, `Brand Red`, `Dark Red`, `Teal` |

### B. Supporting Colors

Colori di supporto per sezioni specifiche, card o accenti.

| Sfondo (Background) | Colori Permessi (Foregrounds) |
| --- | --- |
| **Soft Pink** (`#ff9696`) | `White`, `Black` |
| **Dark Red** (`#640000`) | `White`, `Pale Pink` |
| **Deep Maroon** (`#280000`) | `White`, `Pale Pink`, `Bright Cyan` |
| **Teal** (`#008596`) | `White`, `Black` |
| **Deep Teal** (`#145566`) | `White`, `Bright Cyan` |
| **Midnight** (`#001c32`) | `White`, `Pale Pink`, `Bright Cyan` |

> **Nota:** I colori della palette *Supporting* possono essere utilizzati anche con tinte al **75%**, **50%** e **25%** di opacità.

---

## 3. Implementazione CSS (Copia/Incolla)

Questo CSS definisce le variabili globali e le classi di utilità che applicano le regole sopra descritte. Utilizzando queste classi, le variabili `--fg-1`, `--fg-2`, ecc., cambieranno dinamicamente in base allo sfondo.

```css
/* --- 1. PRIMITIVES --- */
:root {
  --c-red:         #e60000;
  --c-white:       #ffffff;
  --c-black:       #000000;
  --c-pale-pink:   #ffdcdc;
  
  --c-dark-red:    #640000;
  --c-teal:        #008596;
  
  --c-soft-pink:   #ff9696;
  --c-maroon:      #280000;
  --c-cyan:        #69ebf8;
  --c-deep-teal:   #145566;
  --c-midnight:    #001c32;
}

/* --- 2. INTERACTION CLASSES --- */
/* Uso: Applica la classe al container.
   Usa var(--fg-1), var(--fg-2), var(--fg-3) per gli elementi interni.
*/

/* === BASE === */

/* 1. Red Background */
.bg-base-red {
  background-color: var(--c-red);
  --fg-1: var(--c-white);
  --fg-2: var(--c-black);
  --fg-3: var(--c-pale-pink);
  color: var(--fg-1); /* Default text */
}

/* 2. Black Background */
.bg-base-black {
  background-color: var(--c-black);
  --fg-1: var(--c-white);
  --fg-2: var(--c-red);
  --fg-3: var(--c-pale-pink);
  color: var(--fg-1);
}

/* 3. White Background */
.bg-base-white {
  background-color: var(--c-white);
  --fg-1: var(--c-black);
  --fg-2: var(--c-red);
  --fg-3: var(--c-dark-red);
  --fg-4: var(--c-teal);
  color: var(--fg-1);
}

/* === SUPPORTING === */

/* 1. Soft Pink Background */
.bg-supp-soft-pink {
  background-color: var(--c-soft-pink);
  --fg-1: var(--c-white);
  --fg-2: var(--c-black);
  color: var(--fg-2); /* Black è più leggibile qui come default */
}

/* 2. Dark Red Background */
.bg-supp-dark-red {
  background-color: var(--c-dark-red);
  --fg-1: var(--c-white);
  --fg-2: var(--c-pale-pink);
  color: var(--fg-1);
}

/* 3. Deep Maroon Background */
.bg-supp-maroon {
  background-color: var(--c-maroon);
  --fg-1: var(--c-white);
  --fg-2: var(--c-pale-pink);
  --fg-3: var(--c-cyan);
  color: var(--fg-1);
}

/* 4. Teal Background */
.bg-supp-teal {
  background-color: var(--c-teal);
  --fg-1: var(--c-white);
  --fg-2: var(--c-black);
  color: var(--fg-1);
}

/* 5. Deep Teal Background */
.bg-supp-deep-teal {
  background-color: var(--c-deep-teal);
  --fg-1: var(--c-white);
  --fg-2: var(--c-cyan);
  color: var(--fg-1);
}

/* 6. Midnight Blue Background */
.bg-supp-midnight {
  background-color: var(--c-midnight);
  --fg-1: var(--c-white);
  --fg-2: var(--c-pale-pink);
  --fg-3: var(--c-cyan);
  color: var(--fg-1);
}
```

---

## 4. Architettura dei Temi (Theme System)

L'applicazione gestisce i temi attraverso un sistema gerarchico rigoroso che non si limita a invertire i colori, ma ridefinisce l'esperienza visiva mantenendo l'identità del brand.

### 4.1 Architettura: "Semantic Layering"

L'implementazione non usa colori "grezzi" (es. `#e60000`) direttamente nei componenti, ma utilizza un sistema a tre livelli per garantire coerenza e facilitare il cambio di tema.

1. **Primitives (Le Fondamenta):**
Definiscono i colori del brand Havas in modo assoluto. Questi valori **non cambiano mai**, indipendentemente dal tema.
* `--c-red`: Brand Red (Colore chiave).
* `--c-black`: Brand Black (Contrasto massimo).
* `--c-white`: Pure White.
* *Palette di Supporto:* Include toni fissi come Soft Pink, Teal e Midnight.


2. **Semantic Tokens (Il Ponte):**
Queste variabili astratte cambiano valore in base al tema attivo (Light o Dark). È qui che avviene la logica dello switch.
* Esempi: `--color-bg`, `--color-text`, `--color-accent`.


3. **Context Classes (Le Regole di Brand):**
Classi speciali (vedi Sezione 3, es. `.bg-base-red`) che **forzano** regole specifiche di contrasto indipendentemente dal tema attivo. Questo serve per preservare l'identità visiva (es. su sfondo Rosso, il testo deve essere sempre Bianco o Nero, mai grigio, sia in Light che in Dark mode).

### 4.2 Equilibrio dei Temi Light / Dark

**☀️ Light Theme (Default)**
Uno stile pulito, clinico e ad altissimo contrasto.

* **Sfondo:** Bianco Puro (`#ffffff`). Non usa grigi chiari come base.
* **Testo:** Nero Puro (`#000000`).
* **Bordi:** Grigi molto chiari (`#e4e4e7`) per definire le card in modo sottile.
* **Accento:** Rosso Havas (`#e60000`) per azioni primarie e punti focali.

**🌑 Dark Theme**
Implementato con stile **"OLED Black"**, evitando il classico "Dark Grey".

* **Sfondo:** Nero Puro (`#000000`). Scelta stilistica che comunica premiumness e profondità.
* **Superfici:** Grigi scurissimi (`#0a0a0a`, `#1a1a1a`) appena percettibili per separare le card dallo sfondo.
* **Testo:** Bianco Puro (`#ffffff`).
* **Accento:** Mantiene il Rosso Havas (`#e60000`) brillante. A differenza di molti dark mode che desaturano i colori, qui si preserva la vivacità del brand. I colori di errore vengono leggermente schiariti (`#ef4444`) solo per garantire leggibilità su nero.

### 4.3 Sfruttamento della Palette Havas

L’applicazione usa la palette in modo gerarchico e funzionale, mai puramente decorativo.

* **Dominanti (Core Brand):**
* **Rosso:** Il filo conduttore visivo. Usato per CTA primarie, loghi e stati critici.
* **Bianco e Nero:** Usati in modo assoluto per la tipografia e il layout.


* **Supporto (Functional & Contextual):**
* **Teal / Cyan:** Usati per stati informativi o differenziazione sezioni.
* **Soft Pink / Dark Red:** Variazioni tonali per rimanere nella famiglia del rosso senza essere aggressivi.
* **Midnight (`#001c32`):** Alternativa profonda al nero per footer o sezioni speciali; offre una sfumatura bluastra elegante.



### Conclusione

Il design system è **rigoroso e tipografico**. Non "inventa" colori intermedi, ma si affida al forte contrasto tra i tre pilastri (Rosso, Bianco, Nero), relegando le tinte di supporto a contesti specifici definiti nelle classi di utilità universali.