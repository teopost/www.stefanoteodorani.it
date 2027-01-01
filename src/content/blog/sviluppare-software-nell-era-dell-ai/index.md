---
title: "Sviluppare software nell'era dell'AI: il programmatore non è più quello che scrive codice"
description: "L'esperienza di Andreas Kling con Ladybird: agenti AI, piccoli team e un mestiere che si ridefinisce."
date: 2027-01-01
categories: [work]
tags: [ai, opensource]
---

C'è una trasformazione in corso nel mondo dello sviluppo software che va ben oltre la possibilità di chiedere a un'intelligenza artificiale di scrivere una funzione o correggere un errore. Sta cambiando il modo stesso in cui concepiamo la programmazione, organizziamo i progetti e definiamo il ruolo dello sviluppatore.

A raccontarla è [Andreas Kling](https://www.youtube.com/watch?v=-2K4OPYI3Ho&t=1820s), fondatore di Ladybird, un progetto ambizioso: realizzare un browser completamente indipendente, senza utilizzare motori esistenti come Chromium o WebKit.

Il progetto è interessante anche per le sue dimensioni: un gruppo molto piccolo di sviluppatori sta affrontando un lavoro che tradizionalmente avrebbe richiesto organizzazioni ben più grandi. Il segreto è un utilizzo intensivo degli agenti AI.

## Il programmatore non deve più necessariamente scrivere codice

Per decenni abbiamo identificato la programmazione con la scrittura del codice. Conoscere un linguaggio, padroneggiarne le librerie e saper risolvere problemi tecnici erano le competenze fondamentali di uno sviluppatore.

L'AI sta separando due attività che fino a ieri erano praticamente inseparabili: sapere cosa deve fare un software e sapere come tradurre quell'esigenza in codice.

Se un agente è in grado di implementare una funzionalità, compilare, eseguire i test e correggere autonomamente gli errori, quanto ha ancora senso scrivere manualmente ogni istruzione?

Il valore dello sviluppatore si sposta verso altre attività: definire il problema, progettare l'architettura, fornire il contesto, verificare i risultati e guidare gli agenti.

Non si tratta di smettere di programmare, ma di passare dal programmare al dirigere la programmazione.

## Agent Ergonomics: scegliere le tecnologie pensando all'AI

Kling introduce un concetto interessante: Agent Ergonomics.

Tradizionalmente scegliamo un linguaggio di programmazione valutando quanto sia comodo per gli sviluppatori umani. In futuro dovremo considerare anche quanto sia adatto a essere utilizzato dagli agenti AI.

Un linguaggio molto diffuso, ben documentato e con un ecosistema maturo potrebbe risultare preferibile a uno teoricamente migliore, ma poco conosciuto dai modelli.

Il criterio di scelta delle tecnologie potrebbe quindi cambiare: non più soltanto ciò che piace ai programmatori, ma ciò che permette agli agenti di lavorare meglio.

Il linguaggio diventa uno strumento, non un'identità professionale.

## 25.000 righe di codice in due settimane

Kling ha raccontato di aver utilizzato agenti AI per migrare circa 25.000 righe di codice C++ del motore JavaScript di Ladybird verso Rust. Il lavoro ha richiesto circa due settimane e un costo di circa 400 dollari in abbonamenti AI.

Il risultato è notevole, ma ancora più interessante è il metodo.

La vecchia implementazione e quella nuova sono state eseguite parallelamente, confrontando i risultati prodotti per individuare eventuali differenze. L'AI si è occupata della migrazione, mentre test e verifiche automatiche hanno permesso di controllarne la correttezza.

Non tutto, però, era perfetto: il codice generato funzionava, ma in alcuni casi era inefficiente e richiedeva successive ottimizzazioni.

È una distinzione fondamentale: produrre codice corretto non significa necessariamente produrre buon software.

## Un team di persone, tanti agenti

L'approccio di Kling non consiste più nell'utilizzare l'AI come un semplice assistente. Gli agenti ricevono attività complesse e possono lavorare autonomamente anche per ore o giorni.

Un agente principale mantiene la visione complessiva, mentre altri agenti si occupano di attività specifiche, come correggere errori, modificare componenti o eseguire test.

È un'organizzazione che ricorda quella di un gruppo di lavoro tradizionale, con una differenza: i collaboratori sono software e possono lavorare contemporaneamente.

Questo modello potrebbe rendere i piccoli team estremamente competitivi. Il vantaggio non sarà necessariamente avere centinaia di sviluppatori, ma saper coordinare efficacemente poche persone e numerosi agenti.

A mio parere, il nuovo collo di bottiglia rischia di non essere più la produzione del codice, ma la capacità di verificarlo e mantenere coerente l'intero progetto.

## Anche l'open source deve cambiare

Una conseguenza sorprendente riguarda la collaborazione open source.

Ladybird ha deciso di non accettare più Pull Request da contributori esterni. Il motivo è il rischio: oggi chiunque può generare migliaia di righe di codice con pochi dollari, ma chi le riceve continua a non sapere con quali intenzioni siano state scritte.

Il valore del codice è crollato, il rischio di accettarlo da sconosciuti no.

Kling propone quindi un modello diverso: i contributori dovrebbero concentrarsi sulla segnalazione di bug, problemi e nuove funzionalità, lasciando al team principale l'implementazione.

Non è la fine dell'open source, ma una possibile evoluzione delle sue modalità di collaborazione.

## La competenza tecnica conta ancora, forse più di prima

L'AI abbassa enormemente la soglia per realizzare applicazioni semplici. Anche persone senza esperienza di programmazione possono oggi costruire piccoli software.

Ma affrontare sistemi complessi richiede ancora conoscenze profonde.

Kling non era necessariamente un esperto di Rust quando ha avviato la migrazione: conosceva molto bene i motori JavaScript e l'architettura dei browser. È stata questa competenza a permettergli di guidare gli agenti e riconoscere gli errori.

La conoscenza del dominio diventa quindi una risorsa fondamentale.

Saper scrivere codice potrebbe valere meno di ieri. Sapere cosa costruire, come progettarlo e come verificare che funzioni davvero potrebbe valere molto di più.

## Il programmatore diventa il direttore d'orchestra

L'esperienza di Andreas Kling suggerisce che non stiamo semplicemente automatizzando la programmazione: stiamo ridefinendo il mestiere.

Il programmatore del futuro dovrà saper definire obiettivi, suddividere problemi complessi, distribuire attività tra agenti, costruire sistemi di verifica e intervenire quando le soluzioni prodotte non sono affidabili.

La vera competenza non sarà scrivere il codice più velocemente, ma organizzare un processo nel quale l'AI possa produrre software di qualità.

Forse, tra qualche anno, guarderemo alla programmazione manuale come a una forma di artigianato: una competenza ancora utile, ma non più necessariamente il modo principale per realizzare un prodotto.

**Il programmatore non sarà più soltanto colui che scrive il software, ma colui che sa come farlo costruire.**
