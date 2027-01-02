/* ==========================================================================
   CONFIG.JS — PANNELLO DI CONTROLLO DEL SITO
   --------------------------------------------------------------------------
   Generato dal Pannello di gestione (admin.html) il 25/12/2026, 00:22:19.
   Si può modificare anche a mano. Il sito calcola da solo prezzo al kg,
   kg per spedizione, prima data di partenza e badge "Miglior prezzo al kg".

   REGOLE D'ORO SE MODIFICHI A MANO:
     1. Numeri col PUNTO decimale, senza simbolo €:  49.90
     2. Testi tra virgolette doppie:  "Ottobre"
     3. Non cancellare virgole, graffe { } o parentesi.
     4. attivo: false → prodotto visibile ma "Non disponibile".
     5. Ogni link SumUp deve avere ESATTAMENTE l'importo del prodotto.
   ========================================================================== */

window.CONFIG = {

  /* 1) CASSETTE RACCOLTO FRESCO — prezzo finale; il prezzo al kg lo calcola il sito */
  cassette: {
    pesoKg: 18,                   // peso di ogni cassetta in kg
    giorniPreavviso: 5,           // giorni minimi tra ordine e partenza
    mesiPartenza: "gen,feb,mar",  // mesi in cui il cliente può scegliere la partenza (gen, feb, mar, apr, ... dic)
    giorniPartenza: "lun,mar",    // giorni della settimana in cui si spedisce (lun, mar, mer, gio, ven)
    margineGiorniLavorativi: 5,   // la cassetta parte al più tardi entro questi giorni lavorativi dalla data preferita
    speseSpedizione: "Spedizione inclusa",
    tipoPredefinito: "mista",     // "spremuta", "mista" o "tavola"

    tipi: {
      spremuta: {
        attivo: true,
        nome: "Cassetta da spremuta",
        varieta: "Bionda Siciliana",
        descrizione: "Arance ricchissime di succo, perfette per spremute e centrifughe.",
        prezzoTotale: 49.90,      // prezzo IVA e spedizione inclusi → 2,77 €/kg
        sumupUrl: "https://pay.sumup.com/r/s/QHSSQ61L"   // link SumUp da 49,90 €
      },
      mista: {
        attivo: true,
        nome: "Cassetta mista",
        varieta: "Metà Washington Navel, metà Bionda Siciliana",
        descrizione: "Il meglio dei due mondi: arance da gustare a spicchi e arance da spremuta.",
        prezzoTotale: 54.90,      // prezzo IVA e spedizione inclusi → 3,05 €/kg
        sumupUrl: "https://pay.sumup.com/r/s/QDN9HB2X"   // link SumUp da 54,90 €
      },
      tavola: {
        attivo: true,
        nome: "Cassetta da tavola",
        varieta: "Washington Navel",
        descrizione: "Arance dolci, croccanti e senza semi, da mangiare a spicchi.",
        prezzoTotale: 59.90,      // prezzo IVA e spedizione inclusi → 3,33 €/kg
        sumupUrl: "https://pay.sumup.com/r/s/Q1GQYO5I"   // link SumUp da 59,90 €
      }
    }
  },

  /* 2) ADOZIONE ALBERO — ARANCE NAVELINA */
  adozioneArance: {
    attivo: true,
    nome: "Adotta un Albero di Arance Washington Navel",
    prezzoTotale: 108.00,          // IVA e spedizioni incluse → 2,00 €/kg
    kgTotali: 54,
    numeroSpedizioni: 2,
    meseApertura: "Ottobre",
    periodoSpedizioni: "a maturazione raggiunta, tra dicembre e gennaio",
    sumupUrl: "https://pay.sumup.com/r/s/QIL75W91"   // link SumUp da 108,00 €
  },

  /* 3) ADOZIONE ALBERO — MANDARINO TARDIVO DI CIACULLI */
  adozioneMandarini: {
    attivo: true,
    nome: "Adotta un Albero di Mandarino Tardivo dei Ciaculli",
    prezzoTotale: 94.00,
    kgPerSpedizione: 10,
    numeroSpedizioni: 2,
    periodoSpedizioni: "Febbraio e Marzo",
    sumupUrl: "https://pay.sumup.com/r/s/Q6M1X73R"   // link SumUp da 94,00 €
  },

  /* 3b) CASSETTA REGALO — confezione curata, con biglietto */
  cassettaRegalo: {
    attivo: true,
    nome: "Cassetta Regalo",
    varieta: "Washington Navel e Bionda Siciliana, scelte una a una",
    descrizione: "I frutti più belli del raccolto, avvolti uno a uno nella carta velina e confezionati a mano, con un biglietto per la tua dedica.",
    pesoKg: 8,
    prezzoTotale: 32.00,          // IVA e spedizione incluse → 4,00 €/kg
    sumupUrl: "https://pay.sumup.com/r/s/Q0AMMIXN"   // link SumUp da 32,00 €
  },

  /* 4) FOTO — percorso nella cartella "foto" del sito; vuoto = non compare */
  foto: {
    principale: "",
    galleria: [
      { file: "", didascalia: "I nostri alberi carichi di frutti" },
      { file: "", didascalia: "La raccolta, rigorosamente a mano" },
      { file: "", didascalia: "La cassetta pronta a partire" },
      { file: "", didascalia: "Chi coltiva le tue arance" },
      { file: "", didascalia: "L'agrumeto" },
      { file: "", didascalia: "Dentro, il succo di Sicilia" }
    ]
  },

  /* 5) LA NOSTRA STORIA — per un nuovo paragrafo: \n\n nel testo; attivo: false = sezione nascosta */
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

  /* 6) IMPOSTAZIONI GENERALI */
  generale: {
    nomeBrand: "Agrumi di Costanza",
    payoff: "Dalla terra dell'emiro alla tua tavola",
    localita: "Misilmeri · Sicilia",
    web3formsKey: "0fe33264-f899-451e-8174-de0af93dcebe", // chiave da web3forms.com
    emailOggettoOrdini: "Nuova prenotazione agrumi",
    whatsappNumero: "393519553833",          // senza + e senza spazi
    emailContatto: "agrumi@connettindustria.it",
    attesaPrimaDelPagamentoMs: 2500
  },

  /* 7) DATI LEGALI (FOOTER) */
  legale: {
    ragioneSociale: "Santa Ippolito",
    partitaIva: "06842000827",
    sedeLegale: "Via San Giovanni Battista 31, 90036 Misilmeri (PA)",
    pec: "agriramondo@pec.it",
    rea: "",
    linkPrivacy: "privacy.html",
    linkTermini: "termini.html"
  }
};
