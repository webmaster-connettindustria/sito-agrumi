/* ==========================================================================
   CONFIG.JS — PANNELLO DI CONTROLLO DEL SITO
   --------------------------------------------------------------------------
   Questo è l'UNICO file da modificare per cambiare prezzi, pesi, spedizioni,
   link di pagamento SumUp e dati aziendali. Il sito ricalcola da solo:
     - totali (es. 25 kg x 3,00 €/kg = 75,00 €)
     - prezzo equivalente al kg delle adozioni (es. 135 € / 50 kg = 2,70 €/kg)
     - kg totali e kg per spedizione
     - prima data di partenza utile della cassetta (oggi + giorni di preavviso)

   REGOLE D'ORO PER NON ROMPERE NULLA:
     1. I numeri si scrivono col PUNTO decimale, senza simbolo €:  3.00  (non 3,00 €)
     2. I testi vanno sempre tra virgolette doppie:  "Ottobre"
     3. Non cancellare virgole a fine riga, graffe { } o parentesi.
     4. attivo: false  → la scheda resta visibile ma con "Non disponibile"
        e il prodotto non è più ordinabile (utile a fine stagione).
     5. Dopo ogni modifica: salva, fai commit su GitHub, Cloudflare pubblica
        da solo in circa 1 minuto.
   ========================================================================== */

window.CONFIG = {

  /* ------------------------------------------------------------------------
     1) CASSETTA RACCOLTO FRESCO
     Il totale NON si scrive: lo calcola il sito (pesoKg x prezzoAlKg).
     ------------------------------------------------------------------------ */
  cassetta: {
    attivo: true,                 // true = ordinabile | false = non disponibile
    nome: "Cassetta Raccolto Fresco",
    varieta: "Arance Navelina e Bionda Siciliana",
    pesoKg: 25,                   // peso della cassetta in kg
    prezzoAlKg: 3.00,             // prezzo al kg IVA inclusa → totale calcolato in automatico
    giorniPreavviso: 7,           // giorni minimi tra ordine e partenza (raccolta su ordine)
    speseSpedizione: "incluse",   // testo mostrato al cliente (es. "incluse" o "+ 12 € Nord Italia")
    sumupUrl: "https://pay.sumup.com/r/s/Q22ZKLZQ"   // link SumUp con importo = totale calcolato!
  },

  /* ------------------------------------------------------------------------
     2) ADOZIONE ALBERO — ARANCE NAVELINA
     Prezzo al kg e kg per spedizione calcolati in automatico:
     prezzoTotale / kgTotali   e   kgTotali / numeroSpedizioni
     ------------------------------------------------------------------------ */
  adozioneArance: {
    attivo: true,
    nome: "Adotta un Albero di Arance Navelina",
    prezzoTotale: 135.00,         // prezzo dell'adozione IVA inclusa
    kgTotali: 50,                 // kg complessivi garantiti nella stagione
    numeroSpedizioni: 2,          // in quante spedizioni dividere i kg (50 / 2 = 25 kg)
    meseApertura: "Ottobre",      // da quando si accettano le prenotazioni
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
    prezzoTotale: 115.00,
    kgPerSpedizione: 15,
    numeroSpedizioni: 2,
    periodoSpedizioni: "Febbraio e Marzo",
    sumupUrl: "https://pay.sumup.com/r/s/Q22ZKLZQ"
  },

  /* ------------------------------------------------------------------------
     4) IMPOSTAZIONI GENERALI
     ------------------------------------------------------------------------ */
  generale: {
    nomeBrand: "Agrumi di Sicilia",          // nome mostrato in alto e nei titoli
    payoff: "Dall'albero alla tua tavola",
    localita: "Sicilia",                     // es. "Ciaculli, Palermo"
    web3formsKey: "311e6e2b-b42c-4cc4-abf9-13e24fc8ecce", // chiave da web3forms.com (gratuita)
    emailOggettoOrdini: "Nuova prenotazione agrumi",
    whatsappNumero: "393929640134",          // formato internazionale, senza + e senza spazi
    emailContatto: "info@tuodominio.it",
    // Tempo (millisecondi) in cui il cliente vede il codice ordine prima del pagamento
    attesaPrimaDelPagamentoMs: 2500
  },

  /* ------------------------------------------------------------------------
     5) DATI LEGALI (FOOTER) — da sostituire con quelli del produttore
     quando si passa dal test al conto del produttore.
     ------------------------------------------------------------------------ */
  legale: {
    ragioneSociale: "INSERISCI RAGIONE SOCIALE",
    partitaIva: "IT00000000000",
    sedeLegale: "Via Esempio 1, 90100 Palermo (PA)",
    pec: "azienda@pec.it",
    rea: "",                                 // opzionale, es. "PA-123456"
    linkPrivacy: "#privacy",                 // es. link a iubenda o pagina privacy
    linkTermini: "#termini"
  }
};
