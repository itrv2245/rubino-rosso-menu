# 🍽️ Menu digitale QR — Rubino Rosso

Menu digitale per ristorante consultabile da **QR code**, con due menu che cambiano da soli in base a giorno e ora:

- **Pranzo Lavoro** → mostrato in automatico solo nei **giorni feriali a pranzo** (salta in automatico i festivi nazionali, Pasqua e Pasquetta comprese, più eventuali date extra impostate dal gestore).
- **Menù Standard** alla carta → sempre disponibile (e la sera è l'unico mostrato).

Il **gestore** modifica tutto da un pannello semplice protetto da PIN (piatti, ingredienti, allergeni a tocco, prezzi): appena salva, il menu è **online all'istante** per i clienti.

## Com'è fatto
- **Cloudflare Worker** (`src/worker.js`) con asset statici (`public/`): serve le pagine e gestisce le API `/api/menu` (lettura) e `/api/save` (scrittura col PIN).
- **Supabase** come database (una tabella `rubino_menu` con il menu in formato JSON).
- Nessun framework, nessuna dipendenza da installare.

## Pagine
| Pagina | Indirizzo |
|---|---|
| Menu cliente | `/` |
| Pannello gestore | `/admin.html` |
| QR da stampare | `/qr.html` |

## Configurazione (variabili su Cloudflare)
| Variabile | Cosa contiene |
|---|---|
| `SUPABASE_URL` | URL del progetto Supabase |
| `SUPABASE_SERVICE_KEY` | chiave segreta `service_role` (secret) |
| `ADMIN_PIN` | PIN del pannello gestore |

## Licenza
MIT — progetto realizzato per Ristorante Pizzeria Rubino Rosso (Rozzano, MI).
