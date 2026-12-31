---
title: "Tutti esperti di tutto"
description: "L'AI ci ha dato i superpoteri: siamo tutti sistemisti, sviluppatori e DBA. Poi arriva il venerdì pomeriggio."
date: 2026-12-31
categories: [work]
tags: [ai]
---

Una volta per spostare un redolog di Oracle ti serviva un DBA. Oppure un blog come questo, scritto da uno che ci aveva già sbattuto la testa.

Oggi apri una chat, scrivi "spostami i redolog" e dopo dieci secondi hai i comandi, la spiegazione e pure i complimenti per l'ottima domanda.

E così siamo diventati tutti esperti di tutto. Tutti sistemisti, tutti sviluppatori, tutti DBA. Il commerciale si è fatto il gestionale nel fine settimana. Il cugino che ti chiedeva di sistemargli la stampante adesso ti spiega Kubernetes a pranzo.

Lo dico senza snobismo, perché i superpoteri li ho presi anch'io e mi piacciono parecchio. Faccio in un'ora cose che prima mi costavano una settimana, in linguaggi che non ho mai studiato.

Però lo zio di Spider-Man aveva ragione: da un grande potere derivano grandi responsabilità. E lui non aveva neanche accesso alla produzione.

## Il venerdì del supereroe

Immaginate la scena. Venerdì, ore 17:40. Il sito restituisce un errore di permessi. Il nostro supereroe chiede all'AI, che propone qualche controllo da fare. Lui ha fretta, insiste, e alla fine ottiene quello che voleva:

```bash
chmod -R 777 /var/www
```

Funziona! Il sito riparte, il cliente ringrazia, tutti a casa.

Peccato che adesso chiunque abbia un piede su quel server possa riscrivere il sito. Nessuno se ne accorge, perché nessuno ha chiesto. L'errore è sparito, e quando un errore sparisce sembra sempre di averlo risolto.

## Una volta si copiava peggio

Non è che prima fossimo dei santi. Si copiava da Stack Overflow, dai forum e dai blog. Anche da questo: nel 2020 vi suggerivo di [incollare da root](/2020/05/01/schedulare-nmon-nel-crontab/) un bel `curl ... | bash`. L'ho scritto io, con il mio nome sopra.

La differenza è che copiare male era faticoso. Il comando preso dal forum non funzionava quasi mai al primo colpo: dovevi leggere, adattare, sbagliare. A forza di sbagliare qualcosa ti restava in testa.

Adesso funziona subito, e quindi non resta niente.

## Cosa rimane a noi

Se la risposta ce l'hanno tutti, il mestiere si sposta. Conta saper fare la domanda giusta, e soprattutto accorgersi quando la risposta è sbagliata ma scritta benissimo.

Io provo a darmi qualche regola:

1. **Non eseguo quello che non so spiegare.** Se non capisco un comando, chiedo che me lo spieghi. Costa trenta secondi.
2. **Prima di toccare, so come tornare indietro.** Un backup mai ripristinato non è un backup, è una speranza.
3. **In produzione ci vado per ultimo.** L'AI non sa che quel server "di test" lo usano in quaranta.
4. **La firma è la mia.** Quando si rompe qualcosa, "me l'ha detto l'AI" vale quanto "il cane mi ha mangiato i compiti".

L'ultima è quella che conta di più. L'AI scrive il codice, ma alle tre di notte il telefono squilla a te.

## E questo blog?

I miei vecchi articoli li ho messi tutti in una cartella, [pre-ai](/pre-ai/). Spiegano cose che oggi chiunque ottiene in dieci secondi, quindi come istruzioni non servono quasi più.

Non li ho cancellati, però. Dietro ognuno c'è una serata passata a capire perché una cosa non funzionava. È lì che ho imparato a riconoscere una risposta sbagliata, e quel superpotere, per ora, nessuna chat me l'ha regalato.
