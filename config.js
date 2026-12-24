/* ==========================================================================
   CONFIG.JS — PANNELLO DI CONTROLLO DEL SITO
   --------------------------------------------------------------------------
   Questo è l'UNICO file da modificare per cambiare prezzi, pesi, spedizioni,
   link di pagamento SumUp, foto e dati aziendali. Il sito calcola da solo:
     - il prezzo al kg di ogni prodotto (es. 49,90 € / 25 kg = 2,00 €/kg)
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
    pesoKg: 25,                   // peso di ogni cassetta in kg
    giorniPreavviso: 5,           // giorni minimi tra ordine e partenza (raccolta su ordine)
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
        varieta: "Metà Navelina, metà Bionda Siciliana",
        descrizione: "Il meglio dei due mondi: arance da gustare a spicchi e arance da spremuta.",
        prezzoTotale: 54.90,
        sumupUrl: "https://pay.sumup.com/r/s/Q22ZKLZQ"
      },
      tavola: {
        attivo: true,
        nome: "Cassetta da tavola",
        varieta: "Navelina",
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
    nome: "Adotta un Albero di Arance Navelina",
    prezzoTotale: 94.90,          // prezzo dell'adozione IVA e spedizioni incluse
    kgTotali: 50,                 // kg complessivi nella stagione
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
    nome: "Adotta un Albero di Mandarino Tardivo di Ciaculli",
    prezzoTotale: 89.90,
    kgPerSpedizione: 15,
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
     5) IMPOSTAZIONI GENERALI
     ------------------------------------------------------------------------ */
  generale: {
    nomeBrand: "Agrumi di Sicilia",
    payoff: "Dall'albero alla tua tavola",
    localita: "Sicilia",
    web3formsKey: "311e6e2b-b42c-4cc4-abf9-13e24fc8ecce", // chiave da web3forms.com
    emailOggettoOrdini: "Nuova prenotazione agrumi",
    whatsappNumero: "393929640134",          // formato internazionale, senza + e senza spazi
    emailContatto: "info@tuodominio.it",
    attesaPrimaDelPagamentoMs: 2500          // ms in cui il cliente vede il codice ordine
  },

  /* ------------------------------------------------------------------------
     6) DATI LEGALI (FOOTER) — da sostituire con quelli del produttore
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
