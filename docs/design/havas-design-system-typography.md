---
trigger: always_on
---

# 🖋️ Typography Rules of Engagement

Questa guida definisce l'uso corretto della famiglia di font **Baikal** (Havas Brand) all'interno del sistema CSA, basandosi sulla Visual Identity ufficiale e sui file disponibili nella cartella di progetto.

---

## 1. Font Families & Usage

Le regole di utilizzo sono rigide per garantire la coerenza del brand.

| Famiglia | Variante Specifica | Destinazione d'uso (Visual Guide) | Regole di Stile |
| --- | --- | --- | --- |
| **Baikal Exp** | **Medium** | **Headline Usage**: Esclusivo per Copertine (Covers) o Sotto-copertine (Subcovers). | Stabilisce un tono sicuro. Non usare per testi lunghi. |
| **Baikal ExtraCond** | **Semi Bold** | **Sub-Covers & Content**: Sottotitoli in pagine di contenuto, sub-covers. | **Preferibilmente ALL CAPS**. Usare per attirare l'attenzione su parole brevi o frasi corte. |
| **Baikal Normal** | **Regular** | **Body Copy**: Testi lunghi, paragrafi descrittivi. | Progettato per eccellente leggibilità in passaggi lunghi. |

---

## 2. Technical Implementation (Tailwind v4)

In Tailwind v4, i font sono mappati tramite CSS variables nel file `index.css`. Assicurarsi che le variabili puntino ai file corretti.

```css
/* Mapping suggerito in base ai file disponibili */
:root {
  --font-sans: 'Baikal Normal', sans-serif;
  --font-display: 'Baikal Exp', sans-serif;
  --font-condensed: 'Baikal ExtraCond', sans-serif;
}

```

---

## 3. Pesi e Stili (File Mapping)

Di seguito l'elenco dei file `.woff2` presenti nella cartella `fonts` e il loro corretto mappaggio in CSS/Tailwind.

### A. Font Ufficiali della Guida

Questi file corrispondono esattamente alle regole visive della prima immagine:

| File Name | Tailwind Weight | CSS Style | Utilizzo Primario |
| --- | --- | --- | --- |
| `BaikalExp-Medium.woff2` | `font-medium` (500) | Normal | **H1, Hero Titles.** Solo per titoli display di grande impatto. |
| `BaikalExtraCond-SemiBold.woff2` | `font-semibold` (600) | Normal | **H2, H3, Labels.** Spesso in maiuscolo. Ideale per layout densi. |
| `BaikalNormal-Regular.woff2` | `font-normal` (400) | Normal | **P, Body.** Il font di base per tutto il testo di lettura. |

### B. Font Aggiuntivi (Disponibili nella cartella `fonts`)

Sebbene la guida visiva si concentri sui tre stili sopra, la cartella contiene varianti aggiuntive della famiglia **Baikal Normal**. Queste sono a disposizione per esigenze di interfaccia utente (UI) complesse dove la sola variante "Regular" non basta.

| File Name | Tailwind Weight | Utilizzo UI Suggerito |
| --- | --- | --- |
| `BaikalNormal-RegularItalic.woff2` | `italic` | **Citazioni, stati "Empty", Note.** Da usare con parsimonia all'interno del body copy. |
| `BaikalNormal-Medium.woff2` | `font-medium` (500) | **Label di form, Navigazione.** Utile quando il Regular è troppo sottile ma il Bold è eccessivo. |
| `BaikalNormal-SemiBold.woff2` | `font-semibold` (600) | **Button Text, Link attivi.** Ottimo per evidenziare elementi interattivi. |
| `BaikalNormal-Bold.woff2` | `font-bold` (700) | **Strong emphasis, Alert.** Da usare solo per parole chiave critiche all'interno del testo normale o CTA primarie. |

---

## 4. Regole di Rendering e Micro-Tipografia

Per rispettare l'identità visiva Havas:

1. **Maiuscolo (All Caps):** L'uso di `Baikal ExtraCond Semi Bold` prevede preferibilmente l'uso del maiuscolo. In CSS: `uppercase tracking-tight`.
2. **Display Weights:** `Baikal Exp` non deve **mai** essere usato per passaggi di testo lunghi (body copy).
3. **Antialiasing:** Applicare sempre le ottimizzazioni di rendering.

```css
body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

```

> [!TIP]
> **Gerarchia Visiva**: Sebbene tu abbia a disposizione vari pesi di *Baikal Normal* (Bold, SemiBold, Medium), cerca di attenerti alla guida visuale usando `Baikal Exp Medium` per i titoli principali e `Baikal Normal Regular` per il contenuto. Usa i pesi extra (Bold/Medium) solo per micro-interazioni e gerarchia interna ai paragrafi, non per rimpiazzare i titoli display.