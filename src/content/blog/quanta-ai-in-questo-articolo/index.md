---
title: "Quanta AI c'è in questo articolo?"
description: "Cosa significa la percentuale in fondo agli articoli, e con quale criterio la calcolo."
date: 2027-01-02
ai: 85
categories: [work]
tags: [ai]
draft: true
---

In fondo a ogni articolo di questo blog c'è una barra con una percentuale: il contributo dell'intelligenza artificiale. Qui spiego da dove arriva quel numero.

## L'idea: git blame

Chi programma conosce `git blame`, il comando che mostra, riga per riga, chi ha modificato un file per ultimo. Di solito si usa per scoprire chi ha introdotto un errore e, abbastanza spesso, si scopre di essere stati noi.

Con un articolo non funziona altrettanto bene. Un testo scritto dall'AI può nascere da un'idea mia, e una mia correzione può cambiare il senso di un paragrafo intero. Contare le righe direbbe poco, quindi faccio il `blame` delle fasi di lavoro.

## Le quattro fasi

| Fase | Cosa comprende | Peso |
|---|---|---|
| Idea | Scegliere l'argomento e il punto di vista | 10 |
| Fonti | Trovare il materiale, leggerlo ed estrarne i concetti | 20 |
| Stesura | Scrivere il testo | 60 |
| Revisione | Rileggere, correggere, integrare | 10 |

La stesura pesa più di tutto il resto perché è quello che il lettore ha davanti: le parole.

## Il calcolo

Per ogni fase mi chiedo chi ha fatto il lavoro:

- **io**: la fase vale 0
- **insieme**: vale metà del suo peso
- **AI**: vale tutto il suo peso

La somma è la percentuale.

## Un esempio

Il caso più comune: trovo un video interessante e lo passo a un agente AI, che ne estrae i concetti e prepara una bozza. Io la leggo, la correggo e la pubblico.

```
idea        io         0
fonti       insieme   10
stesura     AI        60
revisione   io         0
------------------------
totale                70
```

L'articolo che stai leggendo arriva invece a 85: l'idea è nata insieme (5), il criterio (20) e il testo (60) li ha proposti l'AI, la revisione è mia (0).

## Quanto è preciso?

Poco. I pesi sono arbitrari e il confine tra "io" e "insieme" lo decido a occhio. È una stima, non una misura: serve a distinguere un articolo scritto da me da uno scritto quasi tutto da una macchina, non un 65 da un 70.

Gli articoli nella cartella [pre-ai](/pre-ai/) segnano 0% per un motivo più semplice: quando li ho scritti, una chat a cui chiedere aiuto non c'era.
