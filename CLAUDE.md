# Blog di Stefano Teodorani

Comandi, struttura e front matter degli articoli sono nel `README.md`.

## Articoli scritti con l'AI

Ogni articolo nuovo dichiara nel campo `ai` il contributo dell'AI, da 0 a 100. Il criterio pubblico è in `src/content/blog/quanta-ai-in-questo-blog/index.md`: se cambia lì, aggiorna anche questo file, e viceversa.

### Bozza e revisione in commit separati

1. Quando scrivi la bozza di un articolo, salvala con `draft: true` e fai subito un commit con solo quella cartella, prima di qualsiasi revisione:
   `git commit --author="Claude <noreply@anthropic.com>" -m "Bozza AI: <titolo>"`
2. Le modifiche dell'autore vanno in commit successivi, a suo nome: `Revisione: <titolo>`.
3. Non unire i due passaggi in un solo commit. Non fare push e non togliere `draft: true` se non viene chiesto.

### Calcolo della percentuale

| Fase | Cosa comprende | Peso |
|---|---|---|
| Idea | Argomento e punto di vista | 10 |
| Fonti | Trovare il materiale, leggerlo, estrarne i concetti | 20 |
| Stesura | Scrivere il testo | 60 |
| Revisione | Rileggere, correggere, integrare | 10 |

Per ogni fase: "io" (l'autore) vale 0, "insieme" metà del peso, "AI" tutto il peso. La somma è il valore di `ai`.

- **Stesura**: confronta il commit della bozza con la versione finale, parola per parola (`git diff --word-diff <bozza> -- <file>`). Guarda quanta parte del testo finale viene dalla bozza AI: oltre l'80% è "AI", tra il 20% e l'80% "insieme", sotto il 20% "io". Non usare `git blame` per contare: ogni paragrafo è una riga sola e basta una virgola per cambiarne l'autore.
- **Revisione**: si verifica in git, non si presume. Confronta la bozza AI con la versione da pubblicare: se il testo non è cambiato, o l'ha cambiato solo l'AI, vale "AI" (10), a meno che l'autore dica di averlo riletto e approvato. "io" se le correzioni le ha decise l'autore, "insieme" se alcune le ha proposte l'AI. Rifai il controllo subito prima di pubblicare e aggiorna `ai`.
- **Idea e fonti**: in git non si vedono. Se non emergono dalla conversazione, chiedi all'autore.
- Non dedurre mai dallo stile chi ha scritto un testo, né dalla riga `Co-Authored-By`, che è automatica.
- Mostra il calcolo fase per fase prima di scrivere il valore. Se l'autore ne indica uno suo, vale quello.
- Gli articoli in `src/content/blog/pre-ai/` valgono 0 in automatico: non aggiungere il campo.

## Stile di scrittura degli articoli

Le regole sono in `STILE.md`, che è anche pubblico all'indirizzo `/stile/`. Seguile per ogni articolo, e quando l'autore ne aggiunge o cambia una aggiorna quel file.

@STILE.md
