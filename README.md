# Blog

Blog statico in Astro.

- `npm run dev`: anteprima locale, bozze incluse
- `npm run check`: controllo dei tipi
- `npm run build`: genera il sito in `dist/`

## Pubblicazione

Ogni push su `main` genera e pubblica il sito su https://www.stefanoteodorani.it con GitHub Actions.

## Nuovo articolo

Crea `src/content/blog/nome-articolo/index.md`, con le eventuali immagini nella stessa cartella. L'indirizzo sarà `/anno/mese/giorno/nome-articolo/`.

```md
---
title: Titolo
description: Una frase di riassunto.
date: 2026-12-31
categories: [fun]
tags: [viaggi]
banner: ./foto.jpg
ai: 70
draft: true
---

Testo.
```

`categories`, `tags`, `banner` e `ai` sono facoltativi. `ai` è il contributo dell'AI da 0 a 100, a tua stima (criterio in `src/content/blog/quanta-ai-in-questo-articolo/`): compare in fondo all'articolo. Nell'archivio vale 0 da solo. Con `pinned: true` un articolo resta in cima alla home, subito dopo le directory. Togli `draft: true` per pubblicarlo.

Gli articoli precedenti al 30 novembre 2022 finiscono da soli nell'archivio `/pre-ai/` (data in `src/lib/posts.ts`). I loro file stanno in `src/content/blog/pre-ai/`, che non compare nell'indirizzo.

Titolo, descrizione, dominio e tema (`theme`) del sito sono in `src/site.ts`.
