// Menu iniziale Rubino Rosso (trascritto dalle foto). Il gestore può modificare tutto dal pannello.
// Allergeni: inseriti dove leggibili. Primi/Secondi avevano i numeri scritti a mano poco chiari:
// vanno controllati e completati dal pannello (chip allergeni).
window.RUBINO_SEED = {
  settings: {
    nome: "Rubino Rosso",
    sottotitolo: "Ristorante · Pizzeria",
    citta: "Rozzano (MI)",
    contatti: "Piazza Berlinguer 48, 20089 Rozzano (MI) · Tel. 02 91 67 62 29 · Cell. 393 026 95 48",
    pranzoDalle: "11:30",
    pranzoAlle: "15:00",
    festiviExtra: []
  },
  allergeni: [
    { n: "1",  nome: "Glutine",        desc: "cereali, grano, segale, orzo, avena, farro, kamut e derivati" },
    { n: "2",  nome: "Crostacei",      desc: "gamberi, scampi, granchi e simili" },
    { n: "3",  nome: "Uova",           desc: "maionese, emulsionanti, pasta all'uovo" },
    { n: "4",  nome: "Pesce",          desc: "anche in piccole percentuali" },
    { n: "5",  nome: "Arachidi",       desc: "creme e condimenti anche in piccole dosi" },
    { n: "6",  nome: "Soia",           desc: "latte di soia, tofu, spaghetti di soia e simili" },
    { n: "7",  nome: "Latte",          desc: "yogurt, burro, formaggi, gelato, creme" },
    { n: "8",  nome: "Frutta a guscio",desc: "mandorle, nocciole, noci, anacardi, pistacchi" },
    { n: "9",  nome: "Sedano",         desc: "in pezzi o in preparati, salse e concentrati" },
    { n: "10", nome: "Senape",         desc: "nelle salse e nei condimenti" },
    { n: "11", nome: "Sesamo",         desc: "semi interi e farine che lo contengono" },
    { n: "12", nome: "Solfiti",        desc: "anidride solforosa e solfiti > 10 mg/kg o mg/l" },
    { n: "13", nome: "Lupini",         desc: "arrosti e salamini vegani, farine e similari" },
    { n: "14", nome: "Molluschi",      desc: "cozze, vongole, ostriche, canestrello, ecc." }
  ],
  order: [
    "Antipasti","Primi piatti mare","Primi piatti terra","Risotti",
    "Secondi piatti mare","Secondi piatti carne","Pizze classiche","Pizze speciali",
    "Focacce","Calzoni","Sfilatino","Contorni","Dolci","Bevande","Caffetteria"
  ],
  standard: {
    "Antipasti": [
      { nome: "Impepata di cozze", ingr: "", alg: ["14"], prezzo: "10", disp: true },
      { nome: "Insalata di gamberetti e sedano", ingr: "", alg: ["2","9"], prezzo: "10", disp: true },
      { nome: "Polpa di granchio, scaglie di grano", ingr: "", alg: ["2","9","7"], prezzo: "12", disp: true },
      { nome: "Piovra con patate", ingr: "", alg: ["14"], prezzo: "12", disp: true },
      { nome: "Piovra croccante su crema di ceci", ingr: "", alg: ["14"], prezzo: "13", disp: true },
      { nome: "Misto gratinato Rubino Rosso", ingr: "Gamberi, filetto di pesce, cozze, salmone, canestrelle", alg: ["4","2","14"], prezzo: "16", disp: true },
      { nome: "Tartar di tonno agli agrumi", ingr: "", alg: ["4"], prezzo: "16", disp: true },
      { nome: "Salmone affumicato e stracciatella", ingr: "Con salsa di senape e mele", alg: ["4","7"], prezzo: "14", disp: true },
      { nome: "Tagliere", ingr: "Salumi, formaggio, nduja, cipolla caramellata, gnocco fritto", alg: ["1","7"], prezzo: "12", disp: true },
      { nome: "Crudo e bufala", ingr: "", alg: ["7"], prezzo: "10", disp: true },
      { nome: "Carpaccio di spada marinato", ingr: "", alg: ["4"], prezzo: "10", disp: true },
      { nome: "Burrata di Justin", ingr: "Con pomodoro fresco e terra di olive", alg: ["7"], prezzo: "10", disp: true },
      { nome: "Crudità di pesce", ingr: "", alg: ["4","2","14"], prezzo: "25", disp: true }
    ],
    "Primi piatti mare": [
      { nome: "Spaghetti vongole verace", ingr: "", alg: ["1","14"], prezzo: "12", disp: true },
      { nome: "Spaghetti allo scoglio", ingr: "", alg: ["1","14","2"], prezzo: "13", disp: true },
      { nome: "Linguine sotto coperta Rubino Rosso", ingr: "", alg: ["1","14","2"], prezzo: "15", disp: true },
      { nome: "Paccheri Maremonti", ingr: "", alg: ["1","7"], prezzo: "12", disp: true },
      { nome: "Linguine all'astice", ingr: "", alg: ["1","2"], prezzo: "18", disp: true },
      { nome: "Tagliolini al nero di seppia e riccio di mare", ingr: "", alg: ["1","14"], prezzo: "15", disp: true },
      { nome: "Spaghetti alla chitarra granchio", ingr: "", alg: ["1","2"], prezzo: "15", disp: true }
    ],
    "Primi piatti terra": [
      { nome: "Pappardelle al ragù di cinghiale", ingr: "", alg: ["1"], prezzo: "14", disp: true },
      { nome: "Tagliatelle ai porcini e guanciale", ingr: "", alg: ["1"], prezzo: "13", disp: true },
      { nome: "Fileja alla nduja di Spilinga con stracciatella", ingr: "", alg: ["1","7"], prezzo: "12", disp: true }
    ],
    "Risotti": [
      { nome: "Risotto gamberetti e porcini", ingr: "", alg: ["2"], prezzo: "11", disp: true },
      { nome: "Risotto al sapore di mare", ingr: "", alg: ["2","14"], prezzo: "12", disp: true },
      { nome: "Risotto gambero rosso", ingr: "", alg: ["2"], prezzo: "15", disp: true },
      { nome: "Risotto speck, stracciatella e grana verde", ingr: "", alg: ["7"], prezzo: "12", disp: true }
    ],
    "Secondi piatti mare": [
      { nome: "Misto di pesce alla griglia", ingr: "", alg: ["2","14","4"], prezzo: "20", disp: true },
      { nome: "Frittura di pesce con verdura croccante", ingr: "", alg: ["1","2","14","4"], prezzo: "18", disp: true },
      { nome: "Branzino al sale", ingr: "", alg: ["4"], prezzo: "16", disp: true },
      { nome: "Branzino Maremonti", ingr: "", alg: ["4","14","12"], prezzo: "18", disp: true },
      { nome: "Pesce del giorno alla griglia", ingr: "", alg: ["4"], prezzo: "15", disp: true },
      { nome: "Tranci di tonno scottato, misto di sesamo o pistacchio", ingr: "", alg: ["4","11","8"], prezzo: "14", disp: true },
      { nome: "Spadellata di pesce", ingr: "", alg: ["2","14","4"], prezzo: "18", disp: true }
    ],
    "Secondi piatti carne": [
      { nome: "Costata alla griglia", ingr: "", alg: [], prezzo: "18", disp: true },
      { nome: "Filetti di manzo al cartoccio", ingr: "", alg: [], prezzo: "22", disp: true },
      { nome: "Filetti di manzo alla griglia", ingr: "", alg: [], prezzo: "20", disp: true },
      { nome: "Tagliata rucola e grana", ingr: "", alg: ["7"], prezzo: "16", disp: true },
      { nome: "Tagliata con trevisana e zola", ingr: "", alg: ["7"], prezzo: "16", disp: true },
      { nome: "Tartare di manzo", ingr: "", alg: ["3"], prezzo: "14", disp: true },
      { nome: "Misto di carne alla griglia", ingr: "", alg: [], prezzo: "20", disp: true }
    ],
    "Pizze classiche": [
      { nome: "Margherita", ingr: "Pomodoro, fior di latte, basilico", alg: ["1","7","9"], prezzo: "7", disp: true },
      { nome: "Marinara", ingr: "Pomodoro, aglio, origano", alg: ["1","9"], prezzo: "6", disp: true },
      { nome: "Napoli", ingr: "Pomodoro, fior di latte, filetto di acciughe, origano", alg: ["1","7","4","9"], prezzo: "8", disp: true },
      { nome: "Diavola", ingr: "Pomodoro, fior di latte, salame piccante", alg: ["1","7","9"], prezzo: "8", disp: true },
      { nome: "Quattro Stagioni", ingr: "Pomodoro, fior di latte, olive, funghi, carciofi, prosciutto", alg: ["1","7","12","9"], prezzo: "9", disp: true },
      { nome: "Capricciosa", ingr: "Pomodoro, fior di latte, olive, funghi, carciofi, prosciutto, acciughe, capperi, origano", alg: ["1","7","12","4","9"], prezzo: "10", disp: true },
      { nome: "Ortolana", ingr: "Pomodoro, fior di latte, verdure grigliate", alg: ["1","7","9"], prezzo: "9", disp: true },
      { nome: "Americana", ingr: "Pomodoro, fior di latte, würstel, patate fritte", alg: ["1","7","9"], prezzo: "9", disp: true },
      { nome: "Tonno e cipolla", ingr: "Pomodoro, fior di latte, tonno, cipolla rossa", alg: ["1","7","9","12","4"], prezzo: "9", disp: true },
      { nome: "Bufala", ingr: "Pomodoro, mozzarella di bufala in uscita", alg: ["1","7","9"], prezzo: "10", disp: true },
      { nome: "Crudo e rucola", ingr: "Pomodoro, fior di latte, rucola, crudo", alg: ["1","7","9"], prezzo: "10", disp: true },
      { nome: "Friariella", ingr: "Fior di latte, salsiccia, friarielli", alg: ["1","7","12"], prezzo: "9", disp: true },
      { nome: "Regina", ingr: "Pomodoro, fior di latte, zola, crudo, scaglie di grana", alg: ["1","7","9"], prezzo: "10", disp: true }
    ],
    "Pizze speciali": [
      { nome: "Cleopatra", ingr: "Pomodoro, fior di latte, rucola, crudo, scaglie di grana", alg: ["1","7","9"], prezzo: "10", disp: true },
      { nome: "Quattro Formaggi", ingr: "Fior di latte, zola, scamorza affumicata, grana", alg: ["1","7"], prezzo: "9", disp: true },
      { nome: "Don John", ingr: "Fior di latte, mortadella, burrata, pistacchio", alg: ["1","7","8"], prezzo: "10", disp: true },
      { nome: "Frutti di Mare", ingr: "Pomodoro, frutti di mare", alg: ["1","2","14","4"], prezzo: "12", disp: true },
      { nome: "Rubino Rosso", ingr: "Crema di friarielli, fior di latte, tartar di gambero rosso, stracciatella", alg: ["1","2","4","7","12"], prezzo: "16", disp: true },
      { nome: "Angelica", ingr: "Pomodoro, nduja, stracciatella, grana verde", alg: ["1","7","9"], prezzo: "11", disp: true },
      { nome: "Vesuvio", ingr: "Fior di latte, bufala all'uscita, pomodori gialli, basilico", alg: ["1","7","12"], prezzo: "10", disp: true },
      { nome: "Calabrese", ingr: "Pomodoro, fior di latte, nduja, cipolla rossa, salame piccante", alg: ["1","7","9"], prezzo: "11", disp: true },
      { nome: "Christina", ingr: "Fior di latte, cipolla caramellata, nduja, burrata", alg: ["1","7"], prezzo: "12", disp: true },
      { nome: "Karas", ingr: "Fior di latte, funghi porcini, caciocavallo, pancetta croccante", alg: ["1","7","12"], prezzo: "11", disp: true },
      { nome: "Eleonora", ingr: "Fior di latte, rucola, salmone affumicato, gamberetti, limone", alg: ["1","7","4","2"], prezzo: "13", disp: true }
    ],
    "Focacce": [
      { nome: "Focaccia bianca", ingr: "Olio di oliva, sale, origano", alg: ["1"], prezzo: "4", disp: true },
      { nome: "Focaccia simpatica", ingr: "Rucola, crudo, pomodorini, bufala", alg: ["1","7"], prezzo: "10", disp: true },
      { nome: "Focaccia saporita", ingr: "Tonno, olive taggiasche, rucola, pomodorini", alg: ["1","12","4"], prezzo: "9", disp: true }
    ],
    "Calzoni": [
      { nome: "Calzone normale", ingr: "Pomodoro, fior di latte, prosciutto cotto, grana", alg: ["1","7","9"], prezzo: "7", disp: true },
      { nome: "Calzone farcito", ingr: "Pomodoro, fior di latte, prosciutto cotto, funghi, carciofi", alg: ["1","7","9","12"], prezzo: "8", disp: true }
    ],
    "Sfilatino": [
      { nome: "O' Sfilatino", ingr: "Pomodoro, fior di latte fuori cottura, stracciatella, pomodori secchi, grana verde", alg: ["1","7","9","12"], prezzo: "11", disp: true },
      { nome: "Lo Sfilatino Ponte Sesto", ingr: "Fior di latte, pomodoro fuori cottura, stracciatella, pomodori secchi, pancetta croccante, mortadella, prosciutto crudo di Parma", alg: ["1","7","9","12"], prezzo: "14", disp: true }
    ],
    "Contorni": [
      { nome: "Patate fritte", ingr: "", alg: [], prezzo: "5", disp: true },
      { nome: "Insalata mista", ingr: "", alg: [], prezzo: "5", disp: true },
      { nome: "Spinaci al burro", ingr: "", alg: ["7"], prezzo: "5", disp: true },
      { nome: "Patate al forno", ingr: "", alg: [], prezzo: "5", disp: true },
      { nome: "Verdure alla griglia", ingr: "", alg: [], prezzo: "7", disp: true }
    ],
    "Dolci": [
      { nome: "Tiramisù", ingr: "", alg: ["3","7","1"], prezzo: "5", disp: true },
      { nome: "Mille foglie", ingr: "", alg: ["3","7","1"], prezzo: "5", disp: true },
      { nome: "Cheese cake ai frutti di bosco", ingr: "", alg: ["7","3","1"], prezzo: "5", disp: true },
      { nome: "Panna cotta", ingr: "", alg: ["7","3"], prezzo: "5", disp: true },
      { nome: "Crema catalana", ingr: "", alg: ["3","7"], prezzo: "5", disp: true },
      { nome: "Cannoli siciliani", ingr: "", alg: ["1","7","3","8"], prezzo: "5", disp: true },
      { nome: "Profiteroles", ingr: "", alg: ["1","3","7","8"], prezzo: "5", disp: true },
      { nome: "Gelato", ingr: "", alg: ["7"], prezzo: "5", disp: true },
      { nome: "Frutta", ingr: "", alg: [], prezzo: "5", disp: true },
      { nome: "Affogato caffè", ingr: "", alg: ["7"], prezzo: "5", disp: true },
      { nome: "Affogato whisky", ingr: "", alg: ["7"], prezzo: "7", disp: true }
    ],
    "Bevande": [
      { nome: "Acqua naturale o frizzante 750 ml", ingr: "", alg: [], prezzo: "2,50", disp: true },
      { nome: "Bibite in lattina", ingr: "Coca Cola, Sprite, Fanta, The al limone, The alla pesca", alg: [], prezzo: "2,50", disp: true },
      { nome: "Birra in bottiglia 66 cl", ingr: "", alg: ["1"], prezzo: "6", disp: true },
      { nome: "Birra in bottiglia 33 cl", ingr: "", alg: ["1"], prezzo: "4", disp: true },
      { nome: "Birra alla spina media", ingr: "", alg: ["1"], prezzo: "5", disp: true },
      { nome: "Birra alla spina piccola", ingr: "", alg: ["1"], prezzo: "3", disp: true },
      { nome: "Vino della casa bianco o rosso · 1 litro", ingr: "", alg: ["12"], prezzo: "9", disp: true },
      { nome: "Vino della casa · ½ litro", ingr: "", alg: ["12"], prezzo: "6", disp: true },
      { nome: "Vino della casa · ¼ di litro", ingr: "", alg: ["12"], prezzo: "3", disp: true }
    ],
    "Caffetteria": [
      { nome: "Caffè", ingr: "", alg: [], prezzo: "1", disp: true },
      { nome: "Caffè d'orzo", ingr: "", alg: [], prezzo: "1,50", disp: true },
      { nome: "Caffè decaffeinato", ingr: "", alg: [], prezzo: "1,50", disp: true },
      { nome: "Caffè ginseng", ingr: "", alg: ["7"], prezzo: "1,50", disp: true },
      { nome: "Caffè corretto", ingr: "", alg: [], prezzo: "2", disp: true },
      { nome: "Liquore", ingr: "", alg: [], prezzo: "5", disp: true },
      { nome: "Amaro", ingr: "", alg: [], prezzo: "4", disp: true }
    ]
  },
  speciali: [
    {
      id: "natale", titolo: "Menù di Natale", emoji: "🎄", tema: "natale", prezzo: "50", prezzoBambini: "25", visibile: false,
      sezioni: [
        { titolo: "Antipasti", voci: [
          "Involtini di bresaola ripieni di caprino",
          "Insalata di gamberetti, piovra con ciuffetti di finocchietti al profumo di timo",
          "Crudo di Parma con formaggio stagionato e miele",
          "Polpetta di ricciola accompagnata con crema di broccoli"
        ]},
        { titolo: "Primi", voci: [
          "Paccheri con crema di gamberoni, pomodorini semisecchi e stracciatella di burrata",
          "Risotto con asparagi, speck e crema di pistacchio"
        ]},
        { titolo: "Secondi", voci: [
          "Capretto al forno",
          "Sorbetto al limone",
          "Involtini di spada ripieni accompagnati con crema di patate e zafferano"
        ]},
        { titolo: "Dolci", voci: [ "Panettone o Pandoro con crema di mascarpone" ]},
        { titolo: "Bevande", voci: [ "Acqua, una bottiglia di vino marca Rubino Rosso ogni due persone e caffè" ]}
      ],
      note: "Per prenotazioni: 393 026 9548"
    },
    {
      id: "capodanno", titolo: "Menù di Capodanno", emoji: "🎆", tema: "capodanno", prezzo: "75", prezzoBambini: "", visibile: false,
      sezioni: [
        { titolo: "Antipasti", voci: [
          "Salmone marinato con puntine di asparagi e melagrana",
          "Capesante gratinate",
          "Culatello con formaggio stagionato e marmellata",
          "Polpette di pollo con crema di melanzane",
          "Insalata di gamberetti con carciofi freschi e scaglie di grana"
        ]},
        { titolo: "Primi", voci: [
          "Scialatelli all'aragosta",
          "Risotto con caciocavallo, porcini freschi e bacon croccante"
        ]},
        { titolo: "Secondi", voci: [
          "Rotolo di spigola su letto di crema di piselli",
          "Tagliata di Angus con scaglie di pecorino accompagnata con tortino di patate e zola"
        ]},
        { titolo: "Dolci", voci: [ "Torta fatta in casa Rubino Rosso" ]},
        { titolo: "Bevande", voci: [ "Bottiglia di vino bianco o rosso marca Rubino Rosso, ogni 2 persone", "Acqua" ]}
      ],
      note: "Musica dal vivo, fuochi d'artificio e tanto divertimento. Dopo la mezzanotte spumante e caffè con cotechino e zampone. Prenotazioni: 393 026 95 48"
    }
  ],
  lavoro: {
    data: "",
    primi: [{ nome: "Penne mare e monti" }, { nome: "Sedanini ricotta e pomodoro" }, { nome: "Pasta ai ceci" }],
    secondi: [{ nome: "Stinco al forno" }, { nome: "Moscardini con verdure" }, { nome: "Formaggio misto" }],
    contorni: [{ nome: "Purè di patate" }, { nome: "Insalata mista" }],
    chef: [{ nome: "Gnocchi di patate al salmone con granelli di pistacchio", prezzo: "13" }, { nome: "Gamberoni e scampi alla griglia", prezzo: "20" }],
    formule: { completo: "10", primo: "7", secondo: "8" }
  }
};
