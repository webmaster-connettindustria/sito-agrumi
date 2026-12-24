/* ==========================================================================
   CONFIG.JS — PANNELLO DI CONTROLLO DEL SITO
   --------------------------------------------------------------------------
   Questo è l'UNICO file da modificare per cambiare prezzi, pesi, spedizioni,
   link di pagamento SumUp, foto e dati aziendali. Il sito calcola da solo:
     - il prezzo al kg di ogni prodotto (es. 49,90 € / 27 kg = 1,85 €/kg)
     - kg totali e kg per spedizione delle adozioni
     - la prima data di partenza utile (oggi + giorni di preavviso)
     - il badge "Miglior prezzo al kg" sul prodotto più conveniente

   Più comodo: usa il Pannello di gestione (admin.html), che scrive questo
   file per te.

   REGOLE D'ORO SE MODIFICHI A MANO:
     1. Numeri col PUNTO decimale, senza simbolo €:  49.90  (non 49,90 €)
     2. Testi tra virgolette doppie:  "Ottobre"
     3. Non cancellare virgole a fine riga, graffe { } o parentesi.
     4. attivo: false → prodotto visibile ma "Non disponibile".
     5. Ogni link SumUp deve avere ESATTAMENTE l'importo del prodotto.
   ========================================================================== */

window.CONFIG = {

  /* ------------------------------------------------------------------------
     1) CASSETTE RACCOLTO FRESCO — tre tipi, stesso peso e preavviso.
     Scrivi il prezzo finale: il prezzo al kg lo calcola il sito.
     ------------------------------------------------------------------------ */
  cassette: {
    pesoKg: 27,                   // peso di ogni cassetta in kg
    giorniPreavviso: 5,           // giorni minimi tra ordine e partenza (raccolta su ordine)
    giorniMassimiPartenza: 14,    // il cliente può scegliere la partenza fino a questi giorni dall'ordine
    speseSpedizione: "Spedizione inclusa",  // testo mostrato al cliente
    tipoPredefinito: "mista",     // tipo mostrato per primo: "spremuta", "mista" o "tavola"

    tipi: {
      spremuta: {
        attivo: true,
        nome: "Cassetta da spremuta",
        varieta: "Bionda Siciliana",
        descrizione: "Arance ricchissime di succo, perfette per spremute e centrifughe.",
        prezzoTotale: 49.90,      // prezzo IVA e spedizione inclusi
        sumupUrl: "https://pay.sumup.com/r/s/Q22ZKLZQ"
      },
      mista: {
        attivo: true,
        nome: "Cassetta mista",
        varieta: "Metà Washington Navel, metà Bionda Siciliana",
        descrizione: "Il meglio dei due mondi: arance da gustare a spicchi e arance da spremuta.",
        prezzoTotale: 54.90,
        sumupUrl: "https://pay.sumup.com/r/s/Q22ZKLZQ"
      },
      tavola: {
        attivo: true,
        nome: "Cassetta da tavola",
        varieta: "Washington Navel",
        descrizione: "Arance dolci, croccanti e senza semi, da mangiare a spicchi.",
        prezzoTotale: 59.90,
        sumupUrl: "https://pay.sumup.com/r/s/Q22ZKLZQ"
      }
    }
  },

  /* ------------------------------------------------------------------------
     2) ADOZIONE ALBERO — ARANCE NAVELINA
     €/kg e kg per spedizione calcolati dal sito.
     ------------------------------------------------------------------------ */
  adozioneArance: {
    attivo: true,
    nome: "Adotta un Albero di Arance Washington Navel",
    prezzoTotale: 94.90,          // prezzo dell'adozione IVA e spedizioni incluse
    kgTotali: 54,                 // kg complessivi nella stagione
    numeroSpedizioni: 2,          // in quante spedizioni dividere i kg
    meseApertura: "Ottobre",
    periodoSpedizioni: "a maturazione raggiunta, tra dicembre e gennaio",
    sumupUrl: "https://pay.sumup.com/r/s/Q22ZKLZQ"
  },

  /* ------------------------------------------------------------------------
     3) ADOZIONE ALBERO — MANDARINO TARDIVO DI CIACULLI
     kg totali = kgPerSpedizione x numeroSpedizioni (calcolato dal sito)
     ------------------------------------------------------------------------ */
  adozioneMandarini: {
    attivo: true,
    nome: "Adotta un Albero di Mandarino Tardivo dei Ciaculli",
    prezzoTotale: 89.90,
    kgPerSpedizione: 17,
    numeroSpedizioni: 2,
    periodoSpedizioni: "Febbraio e Marzo",
    sumupUrl: "https://pay.sumup.com/r/s/Q22ZKLZQ"
  },

  /* ------------------------------------------------------------------------
     4) FOTO REALI DELL'AGRUMETO
     Carica le foto nella cartella "foto" del sito (JPG, max ~400 KB l'una)
     e scrivi qui il nome del file, es. "foto/raccolta.jpg".
     Lasciato vuoto ("") = la foto non compare. Se tutte le foto della
     galleria sono vuote, la sezione resta nascosta.
     ------------------------------------------------------------------------ */
  foto: {
    principale: "",               // foto grande in alto (sostituisce l'illustrazione)
    galleria: [
      { file: "", didascalia: "I nostri alberi carichi di frutti" },
      { file: "", didascalia: "La raccolta, rigorosamente a mano" },
      { file: "", didascalia: "La cassetta pronta a partire" },
      { file: "", didascalia: "Chi coltiva le tue arance" },
      { file: "", didascalia: "L'agrumeto" },
      { file: "", didascalia: "Dentro, il succo di Sicilia" }
    ]
  },

  /* ------------------------------------------------------------------------
     5) LA NOSTRA STORIA — testi della sezione "La nostra storia".
     Per andare a capo con un nuovo paragrafo scrivi \n\n dentro il testo.
     attivo: false → la sezione non compare.
     ------------------------------------------------------------------------ */
  storia: {
    attivo: true,
    eyebrow: "La nostra storia",
    titolo: "Mille anni di agrumi, acqua e regine",
    introduzione: "I nostri alberi crescono a Misilmeri, alle porte di Palermo: una terra dove sono passati emiri, cavalieri normanni e imperatori. Ecco perché ci chiamiamo Agrumi di Costanza.",
    capitoli: [
      {
        periodo: "IX–XI secolo",
        titolo: "Gli arabi e il casale dell'emiro",
        testo: "Quando gli arabi arrivarono in Sicilia, nell'827, portarono con sé alberi che l'isola non conosceva: l'arancio amaro e il limone. E portarono soprattutto l'arte di governare l'acqua: canali scavati nella roccia, grandi vasche chiamate gebbie, ruote per sollevarla e distribuirla tra i filari.\n\nSu un colle che domina la valle dell'Eleuterio sorse un casale fortificato: Manzil al-Amīr, il «casale dell'emiro». È da quel nome che nasce Misilmeri, il paese dove ancora oggi coltiviamo i nostri agrumi."
      },
      {
        periodo: "1068",
        titolo: "La battaglia di Misilmeri",
        testo: "Ai piedi del castello dell'emiro, il conte normanno Ruggero d'Altavilla affrontò e sconfisse l'esercito arabo. Il cronista Goffredo Malaterra racconta che i Normanni liberarono verso Palermo i piccioni viaggiatori trovati nel campo nemico, con un messaggio intinto nel sangue: la notizia arrivò in città prima ancora dei superstiti.\n\nFu la battaglia che aprì ai Normanni la strada verso Palermo. Ma i nuovi signori non cancellarono ciò che avevano trovato: tennero i giardini, l'acqua e i sapienti arabi, e su quell'eredità costruirono il Regno di Sicilia."
      },
      {
        periodo: "XII–XIII secolo",
        titolo: "Costanza e Federico, Stupor Mundi",
        testo: "Costanza d'Altavilla, figlia di re Ruggero II, fu l'ultima erede della dinastia normanna. Sposando Enrico VI di Svevia unì due mondi, e nel 1194 diede alla luce Federico, che crebbe a Palermo, tra i mercati e i palazzi della città araba e normanna.\n\nDivenne l'imperatore che i contemporanei chiamarono Stupor Mundi, «meraviglia del mondo»: alla sua corte convivevano sapienti arabi, latini, greci ed ebrei. Il nostro marchio porta il nome di sua madre, Costanza: la donna da cui tutto è cominciato, e una parola che per noi significa cura, pazienza e fedeltà alla terra."
      }
    ],
    oggi: {
      eyebrow: "Oggi",
      titolo: "Risalaimi, la terra dell'acqua",
      testo: "Il nostro agrumeto si trova a Risalaimi, nel territorio di Misilmeri, accanto a un antico ponte arabo e a una delle sorgenti più importanti del Palermitano. È la stessa acqua che, mille anni fa, rese possibili i giardini dell'emiro: ancora oggi scorre limpida e dà vita ai nostri alberi.\n\nLe arance dolci arrivarono più tardi, tra Quattrocento e Cinquecento, e il mandarino nell'Ottocento. Ma la terra, l'acqua e la cura sono quelle di sempre: ogni frutto che ti spediamo viene raccolto a mano, solo quando lo ordini.",
      citazione: "Gli arabi ci hanno lasciato gli agrumi e l'acqua. A noi il compito di custodirli.",
      didascaliaPonte: "Il ponte arabo di Risalaimi, accanto al nostro agrumeto"   // lasciare vuoto per nascondere il disegno
    }
  },

  /* ------------------------------------------------------------------------
     6) IMPOSTAZIONI GENERALI
     ------------------------------------------------------------------------ */
  generale: {
    nomeBrand: "Agrumi di Costanza",
    payoff: "Dalla terra dell'emiro alla tua tavola",
    localita: "Misilmeri · Sicilia",
    web3formsKey: "bf4fac6c-8d08-4b95-9eff-c0687ee177f9", // chiave da web3forms.com
    emailOggettoOrdini: "Nuova prenotazione agrumi",
    whatsappNumero: "393519553833",          // formato internazionale, senza + e senza spazi
    emailContatto: "info@tuodominio.it",
    attesaPrimaDelPagamentoMs: 2500          // ms in cui il cliente vede il codice ordine
  },

  /* ------------------------------------------------------------------------
     7) DATI LEGALI (FOOTER) — da sostituire con quelli del produttore
     ------------------------------------------------------------------------ */
  legale: {
    ragioneSociale: "INSERISCI RAGIONE SOCIALE",
    partitaIva: "IT00000000000",
    sedeLegale: "Via Esempio 1, 90100 Palermo (PA)",
    pec: "azienda@pec.it",
    rea: "",
    linkPrivacy: "#privacy",
    linkTermini: "#termini"
  }
};
