// TOXI Media � Cat�logo de contenidos en Mux
// Fuente de verdad para tv.html y grillas de contenidos.
//
//   id       ? Mux Playback ID (on-demand)
//   duration ? Duraci�n en segundos
//   title    ? T�tulo de pantalla
//   slug     ? Para URLs futuras
//   type     ? film | short | series | live | event | other
//   year     ? A�o de producci�n
//   onTV     ? true = incluido en la playlist del canal
//   collections ? Colecciones a las que pertenece el contenido
export const CONTENT_SOURCE = [

  // ── CURADOS: en el canal ───────────────────────────────────
  { id: 'Zt024bfBG5LGLnsYHY9VrMe2LbvRlInCPZBlGnhTrEWU', duration: 1701.366, title: 'TOXI: Detrás de las risas', slug: 'detras-de-las-risas', type: 'narrativo', year: 2026, onTV: true, release: '2026-10-11T18:00:00', collections: ['toxi-films'] },
  { id: 'iytKgjz1JJhz3Kl01WLcTCFZ9DTVClWf00kn71ACPW1AU', duration: 339.548, title: 'Hotel Oriente', slug: 'hotel-oriente', type: 'narrativo', year: 2026, onTV: true,release:"2026-01-22T20:00:00", collections: ['toxi-films'] },
  { id: 'iVB2ZU00L1WZDQJpqXrIAMg02Cmq4l6C2kKnP02sNP01CQM', duration: 687.228, title: 'Hotel Oriente — Detrás de Escena', slug: 'hotel-oriente-bts', type: 'documental', year: 2026, onTV: true, release: '2026-02-04T13:07:58', collections: ['toxi-films'] },
  { id: 'IHikcrMnpK00Dxsyb7xKpi1qpju01I00JmCpNXXrhg1WZg', duration: 163.081, title: 'Detective Noir', slug: 'detective-noir', type: 'narrativo', year: 2025, onTV: true, release: '2026-02-04T20:38:59', collections: ['toxi-films'] },
  { id: 'RUULhR2QDMRZT01YDXggu7WPKI01nzGyzvK1RPwGY3GyQ', duration: 498.499, title: 'Ver para Coger', slug: 'ver-para-coger', type: 'narrativo', year: 2023, onTV: true, release: '2026-02-04T20:38:42', collections: ['toxi-films'] },
  { id: 'Mqf9GhKKFmd01IH28ITZ00KT4oGLxmr6gvqbNQjGIv301Y', duration: 5563.892, title: 'We Will Rock You', slug: 'we-will-rock-you', type: 'evento', year: 2025, onTV: true, release: '2026-02-07T13:59:26', collections: ['toxi-teatro'] },
  { id: 'LsytAjQ02NdIG2Kh4lOPIAneHBKzTNoasBVOnLd3KHtM', duration: 94.970833, title: 'Hedonismo y Seducción — Tráiler', slug: 'hedonismo-y-seduccion-trailer', type: 'promocional', year: 2026, onTV: true, release: '2026-03-14T21:50:41', collections: ['toxi-films'] },
  
  // ── CATÁLOGO ───────────────────────────────────────────────
  { id: 'cUI9VC3LTXXxk62iQ902Gd84AJVhg3Gd8lhFczPBuqrI', duration: 79.533333, title: '(ICU) Think about v1', slug: '', type: 'musical', year: 2023, onTV: true, release: '2026-03-07T02:44:18', collections: ['toxi-music'] },
  { id: 'B02Qs6Wm3TGMjxm5EZKRowHdNTUPb020048AMJa45YDXVM', duration: 1060.893178, title: '17 Minutos con Cata', slug: '', type: 'documental', year: 2025, onTV: true, release: '2026-03-07T02:44:36', collections: ['toxi-films'] },
  { id: 'IjUQQvDDhAOMHHS57ORIVl9f01vvb5425FmzPIdF5LRI', duration: 73.633333, title: 'A Game of Drones — Early Access Trailer', slug: '', type: 'promocional', year: 2025, onTV: true, release: '2026-03-07T02:44:46', collections: ['toxi-gaming'] },
  { id: 'A14ToM2G9Mmi101NejPlGtAjj8oNGWnyIt302xeWw3oHw', duration: 605.146211, title: 'After You\'re Gone — Fancy Dogs™', slug: '', type: 'documental', year: 2024, onTV: true, release: '2026-03-07T02:45:06', collections: ['toxi-music'] },
  { id: 'CbBSyr5FvC7I00PpxpKNJBW1ibyLuT6Lr52uyeZHHyBg', duration: 2457.566667, title: 'Alfredo Cafferata en TOXI Media', slug: '', type: 'vivo', year: 2024, onTV: true, onRadio: true, release: '2026-03-07T02:45:43', collections: ['agro-toxi'] },
  { id: 'FwKQRefUXBAdA8NesngtUiDxp7eePMyt9QjPooEHzMY', duration: 121.0793, title: 'Cledara — TOXI Ads', slug: '', type: 'promocional', year: 2023, onTV: true, release: '2026-09-16T15:10:54', collections: ['toxi-ads'] },
  { id: 'z02dBVr9YUHF027PkgiIsuhAT02Wb93p9waSKnt0184DkjI', duration: 67.359922, title: 'La Plantación — Música, yoga y arte', slug: '', type: 'promocional', year: 2024, onTV: true, release: '2026-09-16T15:16:39', collections: ['toxi-music'] },
  { id: '2r02CagTvJJIcQ6tp9z01xL5lnAJzRpRSpQrbN00fx8ZAQ', duration: 71.196133, title: 'Las Formas del Laberinto — Premuestra', slug: '', type: 'promocional', year: 2024, onTV: true, release: '2026-09-16T15:18:11', collections: ['toxi-documentales'] },
  { id: 'CuS00GPK18SDCjiir02MljRw6q01wUM017802YGQWAMrG6SM', duration: 67.734333, title: 'Manu Roca - Tarjetas', slug: '', type: 'narrativo', year: 2024, onTV: true, release: '2026-09-16T15:19:11', collections: ['toxi-music'] },
  { id: 'ZfPo2tNUI3vVu8WGFroeiBi00ZkQJGMEwOPZPqZ2b2No', duration: 158.1163, title: 'No te quiero — Fede Vaquero', slug: '', type: 'musical', year: 2024, onTV: true, release: '2026-09-16T15:22:36', collections: ['toxi-music'] },
  { id: 'htP1kafXjWMY02TzTYtIYugZfJAb84Sd701g8SFUlGz1M', duration: 43.418378, title: 'Oblivious Oscar — TOXI Ads', slug: '', type: 'promocional', year: 2024, onTV: true, release: '2026-09-16T15:24:48', collections: ['toxi-ads'] },
  { id: '9C00m9xtvk8bfF0014VUMz9jCKVP44LK0200Z494m7iJepE', duration: 151.466667, title: 'Reel Animación JM — 2021', slug: '', type: 'promocional', year: 2021, onTV: true, release: '2026-09-16T15:29:26', collections: ['toxi-ads'] },
  { id: 'dbcfqlbPy7015be00tIOc01x00q0024FrG1LDd2800QfRSxwU', duration: 102.477378, title: 'Reel TOXI 2023', slug: '', type: 'promocional', year: 2023, onTV: true, release: '2026-09-16T15:30:44', collections: ['toxi-ads'] },
  { id: 'XO02Zpx7C00piEu57q01h5mc00uNep013ezlp7nacEHb2LZQ', duration: 314.230589, title: 'Shiny Stockings — Brillo Urbano Big Band', slug: '', type: 'documental', year: 2023, onTV: true, release: '2026-09-16T15:34:03', collections: ['toxi-music'] },
  { id: '9HZtDpg0141k3QHRq3CQcRTGUsI4gZzQy5oKmTQunvxI', duration: 41.307944, title: 'Superman — Bigbox', slug: '', type: 'promocional', year: 2023, onTV: true, release: '2026-09-16T15:36:23', collections: ['toxi-ads'] },
  { id: 'CCzVfaa8o0052jXFIlD02Dq6PrMvx3dwR02n4Y003KinX6w', duration: 206.372833, title: 'TAXI — Tonto Mike', slug: '', type: 'documental', year: 2023, onTV: true, release: '2026-09-16T15:39:34', collections: ['toxi-music'] },
  { id: 'Q5NlpsL8cS7y8cxlYhek748KHTeLmIylFsP008Y6PIko', duration: 94.345211, title: 'Thank You SaaStock — TOXI Ads', slug: '', type: 'promocional', year: 2023, onTV: true, release: '2026-09-16T15:42:07', collections: ['toxi-ads'] },
  { id: 'xlS0101HJvz00G702MnnAqU4KtmtX3K01pz025g00NgjXoTUBg', duration: 23.815467, title: 'This is SaaStock — Ads', slug: '', type: 'promocional', year: 2023, onTV: true, release: '2026-09-16T15:43:08', collections: ['toxi-ads'] },
  { id: 'FctiBhZGGkWzbqihZVSuz6sk17K4zQx8Wx9ptvBPtng', duration: 51.801756, title: 'Trusting Tuan — Ads', slug: '', type: 'promocional', year: 2023, onTV: true, release: '2026-09-16T15:43:31', collections: ['toxi-ads'] },
  // ── WHAT SHOW ────────────────────────────────────────
  { id: 'KVMD7UdnrUtTmLukVOdQ9GZBtgvTYK02h9VyfP02dstfs', duration: 73, title: 'Borges para niños (Emma Zunz) — What Show', slug: '', type: 'narrativo', year: 2023, onTV: true, release: '2026-10-05T20:04:35', collections: ['what-show'] },
  { id: 'z02O01aMd02YkbeUb01syS400owVLRZ4oOJ6m463hcQ7FseQ', duration: 956.08, title: 'BAFICI Nights con Fabrizio Sanguinetti — What Show', slug: '', type: 'vivo', year: 2023, onTV: true, release: '2026-03-07T02:46:07', collections: ['what-show'] },
  { id: 'Q6ZMfDNCyJ9ysZCnEjxaH5S7AyU02c8kS8GBqyCYj02vQ', duration: 65.106711, title: 'Avengers — What Show', slug: '', type: 'narrativo', year: 2023, onTV: true, release: '2026-09-16T15:08:51', collections: ['what-show'] },
  { id: 'oV2KNfiwH7mQrOlReJYJg5sDWRrYSuA8ywWMjk7RrD4', duration: 315.6, title: 'Aventuras en el Metaverso — What Show', slug: '', type: 'vivo', year: 2023, onTV: true, release: '2026-09-16T15:10:11', collections: ['what-show'] },
  { id: 'dkxZn02rl6LRLTJFnqTebuRA2mGiyUv1xzM8CnQEzmyA', duration: 132.6325, title: 'Duelo — What Show', slug: '', type: 'narrativo', year: 2023, onTV: true, release: '2026-09-16T15:12:47', collections: ['what-show'] },
  { id: 'zVg3aH02Af1CjZaMGPBfy02IoQRCEg7CmAWMSTe9AQBhA', duration: 99.307544, title: 'El Padrino — What Show', slug: '', type: 'narrativo', year: 2023, onTV: true, release: '2026-09-16T15:14:37', collections: ['what-show'] },
  { id: '9EHNd1caBWFtYGiXw8PmBhwMhqCfSXzjy8NJylT8gk00', duration: 76.64, title: 'Marx para niños — What Show', slug: '', type: 'narrativo', year: 2023, onTV: true, release: '2026-09-16T15:19:23', collections: ['what-show'] },
  { id: 'PlKyP3BAEcVJu009l8A2nhqrj9V01ENcNTZ2l00E2YYY01c', duration: 163.788633, title: 'Persecución — What Show', slug: '', type: 'narrativo', year: 2023, onTV: true, release: '2026-09-16T15:27:18', collections: ['what-show'] },
  { id: 'CkfDwqwEfQ767MIJj4f9nxkSeLJmlnPlH002nkV00kAWI', duration: 105.983333, title: 'Regresar — What Show', slug: '', type: 'narrativo', year: 2023, onTV: true, release: '2026-09-16T15:32:07', collections: ['what-show'] },
  { id: 'oRxPhF400GmbWZpOIUlM6twqGAdeMMuY3i5j7wVBD101c', duration: 91.175378, title: 'Supermercado Chino — What Show', slug: '', type: 'narrativo', year: 2023, onTV: true, release: '2026-09-16T15:36:52', collections: ['what-show'] },
  { id: 'A7C00eMvcLCbJZDxtz5ehnk8ZoX9D2fuR6DS02fh23rag', duration: 94.127456, title: 'Extreme Baby — What Show', slug: '', type: 'narrativo', year: 2023, onTV: true, release: '2026-09-16T15:44:48', collections: ['what-show'] },
  { id: '4Wmg5Okb64m926o01t2Ntx1YiaEyfl3Bl7XTgV00p4cos', duration: 85.168422, title: 'El niño salvaje — What Show', slug: '', type: 'narrativo', year: 2023, onTV: true, release: '2026-09-16T15:44:00', collections: ['what-show'] },
  // ── FIN WHAT SHOW ─────────────────────────────────────
  // ── XPLORA ─────────────────────────────────────────
  { id: 'A01ySFFe262ZluGKtsHEjRVhWc5i01fiU02OiGTJwNOGeQ', duration: 51, title: 'Ofidismo (Canción) — Xplora', slug: '', type: 'promocional', year: 2019, onTV: true, release: '2026-09-21T16:36:35', collections: ['xplora-ciencia', 'toxi-music'] },
  { id: '9eZOtpq02vtWC2b01Mqg7J02NBGCFifOfvoNjsqZSd25qU', duration: 30.03, title: 'Potencias — Xplora', slug: '', type: 'documental', year: 2021, onTV: true, release: '2026-09-16T15:29:00', collections: ['xplora-ciencia'] },
  { id: 'D014hA2JftRmSSZaamxIIcBmwQobpbu00dw95Iyshs8Wg', duration: 270.083333, title: 'Ofidismo — Xplora', slug: '', type: 'documental', year: 2019, onTV: true, release: '2026-09-16T15:25:19', collections: ['xplora-ciencia'] },
  { id: 'YqrAvIagysPiaaD6BE02px3sxmmOmA4hDlxy00dgRHu7k', duration: 52, title: 'Micorrizas — Xplora', slug: '', type: 'documental', year: 2021, onTV: true, release: '2026-09-21T16:42:06', collections: ['xplora-ciencia'] },
  { id: '700AgpQpcwlJDMg3BuXRsgdT01adqegniacRKCHKacu01w', duration: 80.747333, title: 'Bioluminiscencia — Xplora', slug: '', type: 'documental', year: 2024, onTV: true, release: '2026-09-16T15:10:34', collections: ['xplora-ciencia'] },
  { id: 'm8ehCQajSn5f8LVTIdGUNlAePZ7iARoXJHCFjOCmkxE', duration: 30.196844, title: 'Charlas Interactivas — Xplora Academy', slug: '', type: 'promocional', year: 2025, onTV: true, release: '2026-03-07T02:46:46', collections: ['xplora-ciencia', 'toxi-ads'] },
  { id: 'YGeWAGrrgyFQkd003Y01LKVCZBalbLKzzrNk34HPx501sc', duration: 270, title: 'Ecolocalización — Xplora', slug: '', type: 'documental', year: 2019, onTV: true, release: '2026-09-21T16:41:45', collections: ['xplora-ciencia'] },
  { id: '47dpod501r66urT6gH2VNCWWBbFKnk6ywK9tjX99vfYM', duration: 292, title: 'Metaverso — Xplora', slug: '', type: 'documental', year: 2023, onTV: true, release: '2026-09-21T16:45:35', collections: ['xplora-ciencia'] },
  { id: 'Q02lOlARC2gR3N6wLFMXFPKy5vYf3FIwjMo7LEiBwI00o', duration: 88.625, title: 'Dimensiones — Xplora', slug: '', type: 'documental', year: 2022, onTV: true, release: '2026-09-16T15:11:14', collections: ['xplora-ciencia'] },
  { id: 'Ynq7bv9PRzAEOlFXHYPgD7YrEqsKr7B40002jVT1QN00h00', duration: 704, title: 'Xplora Juntadas', slug: '', type: 'documental', year: 2024, onTV: true, release: '2026-09-21T16:52:18', collections: ['xplora-ciencia'] },
  { id: 'eWrknMGuEaTdXgp2O6HAOtwByZ1QJwhhujHLM02n1LP8', duration: 271.8, title: 'IA — Xplora', slug: '', type: 'documental', year: 2019, onTV: true, release: '2026-09-16T15:16:02', collections: ['xplora-ciencia'] },
  { id: '9Q2ZWJc5YWy2FS7o3rNyNB5FmVWsBbVzubEDwBeb7dI', duration: 294.616667, title: 'Microbiota — Xplora', slug: '', type: 'documental', year: 2019, onTV: true, release: '2026-09-16T15:19:58', collections: ['xplora-ciencia'] },
  { id: '00W5eEfLg02tB7S2Vy5tEQfHYdsiaxSy9Lj4esbdbsOUI', duration: 2868.448922, title: 'Xplora Night Live', slug: '', type: 'vivo', year: 2025, onTV: true, release: '2026-03-07T03:08:51', collections: ['xplora-ciencia','toxi-streaming'] },
  { id: 'A5V00ZME1qDJfTc5MxSfvLSidTj00puxb6Xd6AdVoeius', duration: 9152.725, title: 'Xplora Night Live 2 — La previa', slug: '', type: 'vivo', year: 2025, onTV: true, release: '2026-06-25T11:23:59', collections: ['xplora-ciencia'] },
  { id: '201g8UPZlZrwjqOv201VFUrPF7BlSHHnm02LUTEbZ009ZfA', duration: 11668.941666666668, title: 'Xplora Night Live 2', slug: '', type: 'vivo', year: 2025, onTV: true, release: '2026-06-26T21:25:47', collections: ['xplora-ciencia'] },
  { id: 'MbFKzNkF5olMIIFEnGn01qEOBwCaYTLgFm6i0002Qq2ItM', duration: 727, title: 'Xplora en La Liga de la Ciencia', slug: '', type: 'vivo', year: 2022, onTV: true, release: '2026-09-21T16:44:16', collections: ['xplora-ciencia'] },
  { id: 'RSWU4WdVz3eD3yoZalubHKBGZMfB00Z00PJgK7KVp6zN00', duration: 5803.5, title: 'Masterclass de Python — Nicolás Martorell (Xplora Academy)', slug: '', type: 'vivo', year: 2025, onTV: true, release: '2026-04-16T16:17:17', collections: ['xplora-ciencia', 'toxi-university'] },
  { id: 'SAnTuoo6QI1fPRWpXvUEkr6rdEo1IAeB1H22NmbngtY', duration: 6762, title: 'Tomátelo con Ciencia — Piloto', slug: '', type: 'vivo', year: 2025, onTV: true, release: '2026-04-16T16:18:46', collections: ['xplora-ciencia', 'toxi-streaming'] },

  // ── FIN XPLORA ─────────────────────────────────────
  { id: 'SKB56hnQQV6Tame5VKea02w8E01Ijm7iyHUY5dZXYHKmU', duration: 1270.811211, title: 'Bebop Big Band _ 7 Abril 2025 _ Bebop Club', slug: '', type: 'documental', year: 2025, onTV: true, release: '2026-03-07T02:46:33', collections: ['toxi-music'] },
  { id: 'KrzHBlHcZCL71mIfCoPKiCMs2iBQMAq8vbhXr701OtQg', duration: 17.966667, title: 'Carola Gil le informa a Carlos Pagni la existencia de Pizza & Pagni', slug: '', type: 'promocional', year: 2025, onTV: true, release: '2026-03-07T02:46:42', collections: ['pizza-y-pagni'] },
  { id: 'FZAP5bJ2O5L16da7Ls1YdSGIiGEZfqTf02dR46z8tfk00', duration: 588.254344, title: 'Cuento de la Selva', slug: '', type: 'narrativo', year: 2021, onTV: true, release: '2026-03-07T02:47:00', collections: ['toxi-films'] },
  { id: 'KqSlF5LSKjW028548zaZ5c7aPQNARdgA9pbuTGrL800r8', duration: 616.782844, title: 'Desarrollos Regenerativos — Novedades María Teresa', slug: '', type: 'documental', year: 2025, onTV: true, release: '2026-03-07T02:47:24', collections: ['agro-toxi'] },
  { id: 'Lsb01QL2dVq63701jEQ01d2DgIo4T2ZzNnRSGNIYeCpX4s', duration: 17.267256, title: 'Detrás de las Risas — Teaser', slug: '', type: 'promocional', year: 2024, onTV: true, release: '2026-03-07T02:47:33', collections: ['toxi-films'] },
  { id: 'PDLQLpJTnqba3Rn6HBdwb6SJwDR5Tmtm02WZH6jNzsFY', duration: 2619.033089, title: 'El Maravilloso Mundo de TOXI', slug: '', type: 'musical', year: 2025, onTV: true, release: '2026-03-07T02:48:17', collections: ['toxi-music'] },
  { id: 'LHWQ2M00sfpUylVuIfX1sTcr3glMguGuwW6lF5aTxTzc', duration: 373.723356, title: 'Hedonismo y Seducción', slug: 'hedonismo-y-seduccion', type: 'promocional', year: 2026, onTV: true, release: '2026-03-13T23:16:27', collections: ['toxi-films', 'toxi-teatro'] },
  { id: 'z3jU3rp9rTOr95501nz025OP2q9FIz89cwPHO7kyT7Lb8', duration: 63.866667, title: 'Galaxy Adventure 2', slug: '', type: 'promocional', year: 2023, onTV: true, release: '2026-03-07T02:48:37', collections: ['toxi-gaming'] },
  // { id: '2yiwT02f7uhnx6yX01qo4b52iffRv8CSVqyMBsYNR02zLY', duration: 1333.457133, title: 'IDA — Claire Fatale & Julian Camps', slug: '', type: 'other', year: null, onTV: true },
  { id: '86NmIj818900IFXfcwEhIyZO3TkP7lYd6NOfqOP8ZSCQ', duration: 6958.04, title: 'Inteligencia Artificial, Abogacía y el Desafío de la Modernización Judicial — con Ian Silberberg', slug: '', type: 'vivo', year: 2025, onTV: true, release: '2026-03-07T02:50:31', collections: ['toxi-university'] },
  { id: '8zmmEvU01roD01y1JxwUY5LWW3OcO61YiGw6UWqpxsyoY', duration: 196.321133, title: 'It\'s a Jungle Out There', slug: '', type: 'musical', year: 2023, onTV: true, release: '2026-03-07T02:51:30', collections: ['toxi-kids'] },
  //{ id: 'l3s1Blhidm1trZYlmnOOwH02AzXzPdBo4QNpviWlibF8', duration: 957.247967, title: 'Lo Que Se Avecina — Piloto', slug: '', type: 'other', year: 2025, onTV: true, collections: [] },
  { id: 'NMymlct00uz1BJMqcJUjcdfSbXGXfoaYuq3bDg702WQlY', duration: 556.389178, title: 'La Biblioteca Café — Viernes 30 de Agosto', slug: '', type: 'documental', year: 2024, onTV: true, release: '2026-03-07T02:52:08', collections: ['toxi-music'] },
  { id: 'xNpGxSdaSkdi8bqzGoQzAo3laBVRgec8t3T827yrT8M', duration: 206.748211, title: 'La Irracional', slug: '', type: 'narrativo', year: 2023, onTV: true, release: '2026-03-07T02:52:19', collections: ['toxi-films'] },
  { id: 'StpQCayHgfczOfy8q9D2UctIoZDrnNTu02ULCQQQr9fA', duration: 108.483378, title: 'Las Formas del Laberinto — Tráiler', slug: '', type: 'promocional', year: 2023, onTV: true, release: '2026-03-07T02:52:30', collections: ['toxi-vr', 'toxi-documentales'] },
  { id: 'q2oWATOAQGdVl3AdhoyAmZ8Zwk6BhJkne02Pk31bwHg4', duration: 42.0003, title: 'Las Siestas de Sol', slug: '', type: 'narrativo', year: 2023, onTV: true, release: '2026-03-07T02:52:39', collections: ['toxi-ads'] },
  { id: 'vNMBQmE2Q6YaxmESqvh2yYZsqfjtpnu9kJp7QKFvRgs', duration: 243.952044, title: 'Lectura en Francés — Juana la Loca', slug: '', type: 'documental', year: 2024, onTV: true, release: '2026-03-07T02:52:45', collections: ['toxi-vr'] },
  { id: '02gDf9x8Z01J8ISIKrlC9DMItd02UI029ikQ1T29Sca02z1U', duration: 53.094711, title: 'MONIYISUS — Tráiler', slug: '', type: 'promocional', year: 2024, onTV: true, release: '2026-03-07T02:52:55', collections: ['moniyisus', 'toxi-streaming'] },
  { id: 'GHZVMKXJaoMnrUxUfVhSVn300gxnFxCSJKK01k3rOKmks', duration: 34.701344, title: 'Maxi Mancuso Quintet — Difusión', slug: '', type: 'promocional', year: 2024, onTV: true, release: '2026-03-07T02:52:59', collections: ['toxi-music'] },
  { id: 'DE01AR1H01dk7JY9q8RsBP7jk122hRQaxKkMJRxirNQWM', duration: 151.860044, title: 'Mentoría de comunicación, locución y doblaje con Demi Roch', slug: '', type: 'promocional', year: 2024, onTV: true, release: '2026-03-07T02:53:04', collections: ['toxi-university'] },
  { id: '02lxmxwxBURGEtO4XtvXro024Zl8yOCUsf6AzfGEkiuSU', duration: 1868.408211, title: 'Mesa Torcida — Piloto', slug: '', type: 'vivo', year: 2024, onTV: true, release: '2026-03-07T02:53:35', collections: ['toxi-streaming'] },
  //{ id: 'E3b021s023Mdu65576vdhrby5yciv8SrPeFdy96LZOOas', duration: 2575.533333, title: 'Moni y Yisus entrevistan a Maxi Mancuso — MONIYISUS #1', slug: '', type: 'other', year: 2024, onTV: true },
  { id: 'h5NFgWueG4nldZesITFtEYpnU01CyExDQ02FZ3tSBrp5w', duration: 1167.467467, title: 'Moni y Yisus entrevistan a Rose Cafferata (fan de Ariana Grande) en TOXI _ MONIYISUS #2', slug: '', type: 'vivo', year: 2024, onTV: true, release: '2026-03-07T02:54:43', collections: ['moniyisus', 'toxi-streaming'] },
  { id: 'YSqI5Wj9dGRwjMh005Xs6a4Q4IPTdmAQJYa4WU1dH12w', duration: 2489.820678, title: 'Moni y Yisus entrevistan al Padre Tomás Méndez _ MONIYISUS #4', slug: '', type: 'vivo', year: 2024, onTV: true, release: '2026-03-07T02:55:39', collections: ['moniyisus', 'toxi-streaming'] },
  { id: '1z01wgDyw3WEGJZXc00qZsWXXqo3hIfCQHMWK8mGsKX01Y', duration: 635.384756, title: 'Prototipazos — Piloto La Impact', slug: '', type: 'documental', year: 2025, onTV: true, release: '2026-03-07T02:58:45', collections: ['toxi-documentales'] },
  { id: 'ec1emgWV3VZVz4G0200wUSiUrV5y4j8jlyjgC8JXn1rFs', duration: 272.939344, title: 'Palta and the Gang — Luna Park, 9 de Mayo de 2024', slug: '', type: 'documental', year: 2024, onTV: true, release: '2026-03-07T02:59:00', collections: ['toxi-music'] },
  { id: 'X7YJlq50211xQS2d9Vi01aD3QY8QKx8nJOC2hWD1ELc5k', duration: 224.140589, title: 'Para Qué Sirve Todo Esto', slug: '', type: 'narrativo', year: 2022, onTV: true, release: '2026-03-07T02:59:13', collections: ['toxi-films'] },
  { id: 'HPsNUFZfR8NY6Tq2qv02NToxV8noBJ8BAGDE59OCD01Kc', duration: 217.133589, title: 'Pierrot le Bolou', slug: '', type: 'narrativo', year: 2022, onTV: true, release: '2026-03-07T02:59:25', collections: ['toxi-films'] },
  { id: 'dJKlr23ualq86KvwfVoMx02g755YL02p6pQQ8dyfghEsc', duration: 19.9783, title: 'Prez - Trailer HD', slug: '', type: 'promocional', year: 2022, onTV: true, release: '2026-03-07T02:59:47', collections: ['toxi-ads'] },
  { id: 'R1EGXfq1DUGMrFblrMMGuppU02fQf01i1LGENQY9m46Ls', duration: 224.1823, title: 'RAKU 楽焼', slug: '', type: 'documental', year: 2025, onTV: true, release: '2026-03-07T03:00:12', collections: ['toxi-documentales'] },
  { id: 'fID5sJbpqtFK01iIllxmwkTE5FvJnI3J7icA3Qjo009gU', duration: 412.328589, title: 'Recoleta bajo la Lluvia — Discover BA con Luz', slug: '', type: 'documental', year: 2024, onTV: true, release: '2026-03-07T03:02:22', collections: ['toxi-documentales'] },
  { id: 'p75vcYJRLEjPMJo011Z1JOERMO5E013B02KCxYN5DR1Dg8', duration: 604.687422, title: 'Santuario del Maipo — Proyecto de Infiltración & Agricultura Sintrópica, Aguatierra', slug: '', type: 'documental', year: 2025, onTV: true, release: '2026-03-07T03:02:45', collections: ['agro-toxi'] },
  { id: 'A7KK900TZvE7DOahDzDEncIz02GbxxJz8IJo01DCaVbOvE', duration: 241.241011, title: 'Sábado a la Noche', slug: '', type: 'documental', year: 2024, onTV: true, release: '2026-03-07T03:02:58', collections: ['toxi-films'] },
  { id: 'qM33QmuwmXJsibPHXJMbFh02V9gT2s7HDEO00v9VB7mHY', duration: 4983.850522, title: 'TOXI Seminars Vol. II — Peronismos (Fabrizio Sanguinetti)', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-03-07T03:04:10', collections: ['toxi-university'] },
  { id: 'wj0015QgHhNxFVU01iXuF8z5hvJ7TUnd02UfwqHa447Whs', duration: 2898.3, title: 'TOXI_ Más allá del más allá _ MONIYISUS #4', slug: '', type: 'vivo', year: 2024, onTV: true, release: '2026-03-07T03:05:13', collections: ['moniyisus', 'toxi-streaming'] },
  { id: '00kmeFWt6viiA02WHx9P01PnsY1RolhnyufiNhf5na7VsE', duration: 4863.358511, title: 'The Greatest Showman — Obra Completa EDLP', slug: '', type: 'evento', year: 2024, onTV: true, release: '2026-03-07T03:06:24', collections: ['toxi-teatro'] },
  //{ id: 'CAG692TzvxtvAQEoR01byCm01xKJUp6GqyJalgQ0200Z6n00', duration: 92.251, title: 'Trailer-Las-catadoras-del-fuhrer', slug: '', type: 'other', year: 2026, onTV: true, collections: [] },
  { id: 'mlTTKbkPDdOTvu963D1p00vz8pihOYpo2iefwZowJP6M', duration: 241.958333, title: 'Viaje — Fermín Tz', slug: '', type: 'musical', year: 2022, onTV: true, release: '2026-03-07T03:08:01', collections: ['toxi-music'] },
  { id: 'tUZ7gRedTD1q602xkadggUxC024cXAN7jxGhIfR73AbIE', duration: 110.652211, title: 'Las Formas del Laberinto - Palacio Libertad', slug: '', type: 'promocional', year: 2026, onTV: true, release: '2026-05-07T15:58:32', collections: ['toxi-vr'] },
  { id: 'cseBPfceuHCbWY3D2OF7WMtQ7DmaYhSdR4ekSOD7QT4', duration: 161.027533, title: 'Yuyo Noé recorre la obra Las formas del laberinto de Dolores Casares', slug: '', type: 'documental', year: 2024, onTV: true, release: '2026-03-07T03:10:04', collections: ['toxi-vr'] },
  { id: 'yyJADkna02dmJtNdyUoHDOYQMcjsxKcjf63O00w01mm1ZI', duration: 149.6495, title: 'Fiesta en la Cocina', slug: '', type: 'musical', year: 2025, onTV: true, release: '2026-03-07T03:10:46', collections: ['toxi-kids'] },
  { id: '6w0200TT00NA02Q1V9E1LgVNIIXb4WgclmjYjPEo02ye8Gcs', duration: 63.146422, title: 'SF Neo Futurists — Ad', slug: '', type: 'promocional', year: 2026, onTV: true, release: '2026-09-16T15:32:39', collections: ['toxi-ads'] },
  { id: '00VG6EL1oC4eI96PVQXeobbdZ6GBNwrmUAexIDdiMpTc', duration: 160.326833, title: 'Hipo Hip Hop', slug: '', type: 'musical', year: 2025, onTV: true, release: '2026-03-07T03:12:19', collections: ['toxi-kids'] },
  
  // OTRO DIA EN LA RED
  { id: 'QUElHo8r5HtNqfh02XfGKm85jUJ01iTGbkyn2D4BeYNZI', duration: 189.148256, title: '0 — Otro Día en la Red 1x01', slug: 'otro-dia-en-la-red', type: 'narrativo', year: 2025, onTV: true, release: '2026-03-07T03:13:07', collections: ['otro-dia-en-la-red'] },
  { id: 'UiK7a7RjMI2LkEnxUEthecrAk4chE00OPr7ic1Tn9lG4', duration: 376.250878, title: 'Una serie para gente cansada — Otro Día en la Red 1x02', slug: 'otro-dia-en-la-red', type: 'narrativo', year: 2025, onTV: true, release: '2026-03-07T02:58:23', collections: ['otro-dia-en-la-red'] },
  { id: 'K6p6zWxcLOtRXb02eWcic00RYQG8SwDxE014o9007ZTBwm8', duration: 588.629711, title: 'III — Otro Día en la Red 1x03', slug: 'otro-dia-en-la-red', type: 'narrativo', year: 2025, onTV: true, release: '2026-03-07T03:15:54', collections: ['otro-dia-en-la-red'] },
  { id: '9pXQ7MUiVlTklMCQdQVdbxoMn85YIC3jObLtzBFN801o', duration: 137.220422, title: 'Muerte y Miedo en las Calles — Otro Día en la Red 1x04', slug: 'otro-dia-en-la-red', type: 'narrativo', year: 2025, onTV: true, release: '2026-03-07T02:56:25', collections: ['otro-dia-en-la-red'] },
  { id: 'Q3kMlL901ouKhER0101Nzija5Y1025jWBV4ORBXTruuFEyM', duration: 455.538422, title: 'ODELaR — Otro Día en la Red 1x05', slug: 'otro-dia-en-la-red', type: 'narrativo', year: 2025, onTV: true, release: '2026-03-07T02:58:07', collections: ['otro-dia-en-la-red'] },
  { id: 'd1Mu65Kcey02gQtRDtcV00U01U01JYwn9dZettLfFmErz3E', duration: 587.0448, title: 'Misión: ODELaR — Otro Día en la Red 1x06', slug: '', type: 'narrativo', year: 2025, onTV: true, release: '2026-03-07T02:53:57', collections: ['otro-dia-en-la-red'] },
  { id: 'oT00wnOnz00iFEzyaOmue00bXx2HOnyX01dII6t4UlGRM7A', duration: 181.764922, title: 'Ni Jorges ni Borges — Otro Día en la Red 1x07', slug: '', type: 'narrativo', year: 2025, onTV: true, release: '2026-03-07T02:56:54', collections: ['otro-dia-en-la-red'] },
  { id: 'HRr2KXg2X800YNuos9Aj2LmZe8XIqHvTMgFrGKc7v7wQ', duration: 189, title: 'Volvé a ODELaR — Otro Día en la Red 2x01', slug: 'otro-dia-en-la-red', type: 'narrativo', year: 2026, onTV: true, release: '2026-04-14T11:18:44', collections: ['otro-dia-en-la-red'] },
  { id: '3GyRcAnmXvKxvNVOLwctczd025sw3gYssdSP7X01miwRE', duration: 418, title: 'ODELaR El Musical - Otro Día en la Red 2x02', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-06-05T00:38:37', collections: ['otro-dia-en-la-red', 'toxi-teatro'] },
  { id: 'MLqVMQ4VqD79zGTUP1PQhdq9nmtPndTZPhNp01Q79Yuc', duration: 776, title: 'Duro de ODELaR - Otro Día en la Red 2x03', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-06-05T00:33:43', collections: ['otro-dia-en-la-red'] },
  { id: '3qY2CPrEaeMkGsiL9BjhXOwalP4FMYNjDWTNdZq6Xuc', duration: 229, title: 'ODELaR sentado - Otro Día en la Red 2x04', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-06-05T00:29:43', collections: ['otro-dia-en-la-red'] },
  { id: 'jydbdxb5CFdw3XAeF2CvQJKTo02mHw9fc1HyVkIix3dQ', duration: 340, title: 'Mood ODELaR - Otro Día en la Red 2x05', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-06-11T20:15:49', collections: ['otro-dia-en-la-red'] },
  { id: 'r8Mu01Bwe7IFDFe5im464bYCKArGXTM1oLa5EhNEpcOI', duration: 235, title: 'Haga algo con las manos - Otro Día en la Red 2x06', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-07-30T19:00:52', collections: ['otro-dia-en-la-red'] },
  { id: 'tKM01JEu8FIE4IZA400OQ5vp02xATnd1oqrWVH2ROqJrkQ', duration: 343, title: 'Usted qué ve — Otro Día en la Red BTS', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-07-31T13:14:04', collections: ['otro-dia-en-la-red'] },
  { id: 'rb7X8CjJduGfO00JKX9I3WJRWs01AJLWXvq4ihJoRwPzc', duration: 224, title: 'Usted qué ve - Otro Día en la Red 2x07', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-07-30T18:57:23', collections: ['otro-dia-en-la-red'] },
  { id: 'fuggP4bFLjVKYTlZiwyjRBGcVyemYJl9EgJ1hYRUj8c', duration: 269, title: 'Salga — Otro Día en la Red 2x08', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-08-06T21:09:13', collections: ['otro-dia-en-la-red'] },
  { id: 'bowUPxzMaN5c4M5unvXk017qeZNsjunojB3cKYUpgpiM', duration: 35, title: 'Entrada en calor — Otro Día en la Red BTS', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-08-13T20:55:50', collections: ['otro-dia-en-la-red'] },
  { id: 'I437DoyKLu84rtSHU6hUBjvJp67Uq00z8fX02qOZERKHc', duration: 421, title: 'Confesiones de Invierno — Otro Día en la Red 2x09', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-08-13T20:46:59', collections: ['otro-dia-en-la-red'] },
  { id: 'MMUOpgCFyh7aC7nfNz57oXKCJSZqgvHZqWLIdMxhSw00', duration: 324, title: 'Hágalo por su tía - Otro Día en la Red 2x10', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-09-03T19:41:14', collections: ['otro-dia-en-la-red'] },
  { id: 'YAuxwlUEKPg2PZ4UTXmJh6fl21nmd6mZYt7fsp02vQS4', duration: 239, title: 'Enfréntese — Otro Día en la Red 2x11', slug: 'otro-dia-en-la-red', type: 'narrativo', year: 2026, onTV: true, release: '2026-09-04T17:02:32', collections: ['otro-dia-en-la-red'] },
  { id: 'QeD01l6eM5kdxSsYOdZQlcTjevR00AEwbDsD1CU4OxN8U', duration: 236, title: 'Cartas para Usted — Otro Día en la Red 2x12', slug: 'otro-dia-en-la-red', type: 'narrativo', year: 2026, onTV: true, release: '2026-09-10T21:07:28', collections: ['otro-dia-en-la-red'] },
  { id: 'llA8A1EJ02j3ikArgeN9Rp1IFQz2zyN2NVXZZYksYhIo', duration: 276, title: 'Búsquese — Otro Día en la Red 2x13', slug: 'otro-dia-en-la-red', type: 'narrativo', year: 2026, onTV: true, release: '2026-09-17T22:09:37', collections: ['otro-dia-en-la-red'] },
    { id: 'aPZpe01oZ9XaLOplOK6GIbDgGxknK6r18wEPOmrNQTRc', duration: 225, title: 'Esfuércese — Otro Día en la Red 2x14', slug: 'otro-dia-en-la-red', type: 'narrativo', year: 2026, onTV: true, release: '2026-09-30T00:11:23', collections: ['otro-dia-en-la-red'] },
  { id: '9QFMEWdi6lM4n7JWnS3jw8AmnzKX4mmvR9vWejsj3CA', duration: 190, title: 'Odelando bajo la lluvia — Otro Día en la Red 2x16', slug: 'otro-dia-en-la-red', type: 'narrativo', year: 2026, onTV: true, release: '2026-10-15T19:39:00', collections: ['otro-dia-en-la-red'] },
    {id: 'Wf2eL028ATt6ZPvx00jswAMkQbJtg4qTZpre02pal8xtno', duration: 100, title: 'ODELaR 360 — Otro día en la red 2x15', slug: '', type: 'narrativo', year: 2026, onTV: true, collections: ['otro-dia-en-la-red'] },
    { id: 'HJM6He1V008a81Rm002DaayCbhJm85mwiNau52yeM026Ec', duration: 374, title: 'Relájese — Otro día en la red 2x17', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-10-20T22:18:01', collections: ['otro-dia-en-la-red'] },
    { id: 'eB02ewl01bmuOcWcoIy6Dfqox027bfw3XZiX6hlamwd3Rw', duration: 266, title: 'Por qué el humanoide CREE — Otro día en la red 2x18', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-10-29T14:53:00', collections: ['otro-dia-en-la-red'] },
     { id: 'g4wyn42A0002WL5Bxzyh01FpK42vLLiBS15eIb01IHP1528', title: '¿Quiere ser su propio explotador? — Otro día en la red 2x19', duration: 176, slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-11-05T22:18:01', collections: ['otro-dia-en-la-red']},
     { id: '2IfniYe5SYoskkAGQDfedv8VxP9OQZvIVU7o2E1fs900', title: 'Post-ODELaR — Otro día en la red 2x20', duration: 149, slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-11-12T22:18:01', collections: ['otro-dia-en-la-red']},
     {id:'022eSJM00rqJ0142OnRP9SYvim87u7xvk00mWC8LpA9EeFA', title: 'ODELaR Animal — Otro día en la red 2x21', duration: 280,type: 'narrativo', year: 2026, onTV: true, release: '2026-11-19T22:18:01', collections: ['otro-dia-en-la-red']},
     {id:"02tRwNhcnJPbuyxrB00pkbEUuB7r02Vmub1O5mU3CSx6QQ",title:'Odelando por Rosario — Otro día en la red 2x22',duration:171,type: 'narrativo', year: 2026, onTV: true, release: '2026-11-27T22:18:01', collections: ['otro-dia-en-la-red']},
  { id: 'ntpN019YVS8FnFx6GLWJkbwGQhbcCispsa01kdDzi9Ypk', duration: 185, title: 'Periodismo odeliano — Otro día en la red 2x23', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-12-04T22:18:01', collections: ['otro-dia-en-la-red'] },
    { id: 'vINCm847RCZVsOL8dcVD01vaXKcKz026M02fy9qJEkOLOM', duration: 1354.436422, title: 'Lo mejor de Otro día en la red', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-12-15T00:50:00', collections: ['otro-dia-en-la-red'] },
    { id: 'tOidQ5QkoNP00OAwEoz02HVWsrpgJLLKtlbFD01LHfGf34', duration: 146, title: 'ODELAR: Especial de Navidad', slug: '', type: 'narrativo', year: 2026, onTV: true, release: '2026-12-24T13:50:00', collections: ['otro-dia-en-la-red'] },
    { id: 'dZ2mYyJ7JD7Ww01Qj9rpjxq02cB2O6WUXV5Fnx6ZNGKR4', duration: 4895.808544, title: 'The Wicked Witch of the West — Parte 1 — EDLP Drama', slug: '', type: 'evento', year: 2026, onTV: true, release: '2026-12-28T22:40:00', collections: ['edlp-drama', 'toxi-teatro'] },
    { id: 'JF9ajELiHpjbxi01EknjBLJ9rF7EAOpO01o6b01u4e3lsY', duration: 2791.289467, title: 'The Wicked Witch of the West — Parte 2 — EDLP Drama', slug: '', type: 'evento', year: 2026, onTV: true, release: '2026-12-28T22:41:00', collections: ['edlp-drama', 'toxi-teatro'] },
      { id: 'YHvCojYHxtocDVyyQC7CGp4i4cmR6vHuhbUO3DJZYxI', duration: 4469.6745, title: 'Cherry Tree Lane — EDLP Drama', slug: '', type: 'evento', year: 2026, onTV: true, release: '2026-12-30T16:30:00', collections: ['edlp-drama', 'toxi-teatro'] },


  


  // AGRO TOXI
  { id: 'pgnh8KYHVuAi8LP2aqe02furPECSSxx6w4YzqELBA3Vw', duration: 1951, title: 'Aguatierra — Centro de demostración', slug: '', type: 'documental', year: 2024, onTV: true, release: '2026-09-03T18:29:11', collections: ['agro-toxi'] },
  { id: 'J3XiOpt01f3wl2U003K9CMFhfkegXaa1fE6ksTn01sI4Nc', duration: 942, title: 'Aguatierra — Recorrido Tren Tren', slug: '', type: 'documental', year: 2024, onTV: true, release: '2026-09-04T12:34:09', collections: ['agro-toxi'] },
  { id: 'KMqFFjIjC4R7FafgSiwFb8oRnDDwkyzq7YDgcMsp9zg', duration: 1070, title: 'MERS VLOG 1', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-06-30T09:22:28', collections: ['agro-toxi'] },
  { id: 'm400b5KKa9zFXdB7pzc00X6U5mekfteej8WHQbI6UR102g', duration: 594, title: 'MERS VLOG 2', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-07-01T00:47:55', collections: ['agro-toxi'] },
  { id: '7aA401UGod4t2zsaIWxH3KEwjMKcO1EuJF1gMvks9C4E', duration: 338, title: 'MERS VLOG 3', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-07-02T02:31:15', collections: ['agro-toxi'] },
  { id: '9orOWaGSufTUXAV02t1i3RVFlz41NHeZDMEUZQSUA202E', duration: 705, title: 'MERS VLOG 4', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-07-24T16:50:46', collections: ['agro-toxi'] },
  { id: 'VdEEcI601TJyUEz535TNYWDpWDU3I02xjdXWbW6Pozt7Y', duration: 1293, title: 'MERS VLOG 5', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-07-24T21:24:22', collections: ['agro-toxi'] },
  { id: '2pvsoB4YE81IJwB3miI9hD7p02VAInuLagXPx01S2f02ao', duration: 1037, title: 'MERS VLOG 6', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-08-11T19:20:00', collections: ['agro-toxi'] },
  { id: 'BNH5OohReGflJrIQ00RHnZE2wzr00T7nIGgCU4l6eOs800', duration: 223.940389, title: 'Campo David — Pre-MERS', slug: '', type: 'documental', year: 2026, onTV: false, release: '2026-06-02T12:19:36', collections: ["agro-toxi"] },
  { id: 'm011yNFD2azVKrbh02pY76Lks3acEw9oi5pyu2htQ5YuM', duration: 204.771244, title: 'Campo David — Pre-MERS', slug: '', type: 'documental', year: 2026, onTV: false, release: '2026-06-02T01:03:37', collections: ["agro-toxi"] },
  { id: 'mPjmV4M6XqBRFrJ601lCbF8C6fT8fxE2GOvxbRA2rKj4', duration: 7173.24, title: 'Primera Masterclass de Alfredo Cafferata — MERS', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-08-06T16:41:23', collections: ['agro-toxi', 'toxi-university'] },
  { id: 'Zwiioqa2AnWflY2z77Bte4sw8NvhxRisvrhhD6N01liY', duration: 6196.722667, title: 'Segunda Masterclass de Alfredo Cafferata — MERS', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-08-06T16:39:49', collections: ['agro-toxi', 'toxi-university'] },
  { id: 'f4FM8I2o601E8lEOzmrFv19d2Dl01lItUURwcP3HxDup4', duration: 5158.922667, title: 'Tercera Masterclass de Alfredo Cafferata — MERS', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-08-06T16:39:48', collections: ['agro-toxi', 'toxi-university'] },
  { id: 'tO6fLZLhMaKNEdsPPtavrKgXrEwKTqjCR1xhyI00rvM00', duration: 87, title: 'El MERS llegó a Ballesteros', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-12-01T19:00:00', collections: ['agro-toxi', 'toxi-noticias'] },

  // DOCUMENTALES
  { id: 'jRBL9g01D6l9rIIL419200N4ZOQyA0202n9P02lI02eBof02IY', duration: 80.830756, title: '¿Qué es Mamarracho?', slug: '', type: 'promocional', year: 2023, onTV: true, release: '2026-03-07T03:18:38', collections: ['toxi-kids'] },
  { id: '2M1OrsTy02LXxW9WxTqMgUxyCiKPzsjjPkor7ZCL9CfE', duration: 230.480256, title: 'Viaje a la Luna', slug: '', type: 'musical', year: 2025, onTV: true, release: '2026-03-07T03:16:54', collections: ['toxi-kids'] },
  { id: 'ascCA5hMxmuLlSRnYiRtuXj7P5hOJdC9ImyfKqaQsQo', duration: 2815, title: 'Pizza y Pagni — Piloto LN', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-03-31T05:56:46', collections: ['pizza-y-pagni'] },
  { id: 'agfEm3toRbicITlQJbJ4ppPrv700kzCrHmFczRDhmcf8', duration: 5693.633333, title: 'Storytelling y Transgresión — Gael P. Rossi (TOXI University)', slug: '', type: 'vivo', year: 2024, onTV: true, onRadio: true, release: '2026-04-16T16:14:20', collections: ['toxi-university'] },
  { id: 'N5ISPSMoo502IHjTdvQt02GeR7xgJUiCFTlxrBLLIhpcg', duration: 2580.9, title: 'Literatura y Realidad Virtual — Ana Arzoumanian (TOXI University)', slug: '', type: 'vivo', year: 2025, onTV: true, onRadio: true, release: '2026-04-16T16:15:42', collections: ['toxi-university', 'toxi-vr'] },
  { id: 'irasB01gOUsUd4E4Iy6yVvp7CYMwYMVB00nr4BKU8tn38', duration: 539.566667, title: 'Ana Arzoumanian en TV Pública — Inteligencia Artificial Hoy', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-04-21T13:55:05', collections: ['toxi-documentales'] },
  { id: 'TP8tkLMpnOLNxwMom2JdlgdJtx9uduzh2xLBKtuhX34', duration: 1764, title: 'AVENIDA Q 2024 - Detrás de escena', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-08-18T18:06:04', collections: ['toxi-teatro'] },
  { id: 'gpyaD02TP7ooRgAxf868u0001IENHX7YPLul2ynnSchMmE', duration: 360, title: 'TOXI VR', slug: '', type: 'promocional', year: 2024, onTV: true, release: '2026-07-22T11:56:43', collections: ['toxi-vr'] },
  { id: 'ydGRAJJlCvzWYGWeHy1YzekpG3wjhNMXX4ubVPqYrmk', duration: 3337, title: 'Ariana Grande — Barclays VLOG', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-07-15T02:47:34', collections: ['toxi-documentales'] },
  { id: '022GZXZ00X4P3r9yuXZnJUqQ7T60201oSo2dSYcaL9i01l600', duration: 202, title: 'Testamentos — Consultas virtuales con Joaquín Santos', slug: '', type: 'promocional', year: 2026, onTV: true, release: '2026-08-25T13:47:19', collections: ['toxi-ads'] },
  { id: 'CJkZYXm1THV5yLckWGpGgZFak8Prj1eUxhQtBG7d1GA', duration: 315, title: 'Desalojo — Consultas virtuales con Joaquín Santos', slug: '', type: 'promocional', year: 2026, onTV: true, release: '2026-08-25T14:43:58', collections: ['toxi-ads'] },
  { id: 'OiVirqXnCrUjCVFOZ5hJ7PpcTRQIGBncd9A00B5AOs7c', duration: 281, title: 'Usucapión — Consultas virtuales con Joaquín Santos', slug: '', type: 'promocional', year: 2026, onTV: true, release: '2026-08-25T14:33:13', collections: ['toxi-ads'] },
  { id: 'UvorQn02OzsZ00vNjPz1cJbEvkGen7hdrEhL3C00t011iGo', duration: 514, title: 'Sociedades — Consultas virtuales con Joaquín Santos', slug: '', type: 'promocional', year: 2026, onTV: true, release: '2026-08-25T14:22:06', collections: ['toxi-ads'] },
  { id: 'eWYrpbcEC1UNJ4R01lvG1O727cw3RcH19Brf3G00cUhqQ', duration: 331, title: 'Accidentes — Consultas virtuales con Joaquín Santos', slug: '', type: 'promocional', year: 2026, onTV: true, release: '2026-08-25T14:53:29', collections: ['toxi-ads'] },
  { id: '8vsNgManYCAW6OAl3IJIRoWrqlQs4eIXWOwtxhrq5Ug', duration: 400, title: 'ELO', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-09-01T00:15:30', collections: ['moniyisus'] },
  { id: '4vD7FFR27nzm8yLOPGcVHRaAHd01ODSw6RBQpMgLEU01E', duration: 582, title: 'Ex Embajada Yugoslava — Recorrido', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-10-16T18:00:00', collections: ['toxi-documentales'] },
  
  
  // ── ENTORNOS VIRTUALES ────────────────────
  { id: '6qXbflxj3ol7Li004VRClZIE9EHDkA8MqvrStjGr8i02s', duration: 2344, title: 'Empezamos a elevarnos II, con Nacho Michalowicz — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-12-01T20:36:00', collections: ['toxi-vr', 'toxi-university'] },
  { id: 't02e8FfE6RuAUUvDvp008rvGrBDOgovhc68I02fTlgIZpU', duration: 3233, title: 'Empezamos a elevarnos I, con Nacho Michalowicz — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-12-01T19:05:00', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'ouzHsvjCnOPYBCCabN00dtOae62EVvkhxwaMhpPiiODI', duration: 1141, title: 'Terminamos los módulos de los edificios II, con Nacho Michalowicz — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-11-17T20:17:00', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'OyAs00yyemffEIJaVEPLkVfK00d1SOfkjy6Slm13YdafI', duration: 3587, title: 'Terminamos los módulos de los edificios I, con Nacho Michalowicz — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-11-17T18:46:00', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'SXEeBitzDlCdMfNiG3crdF02I02FtNogSsl1K8kDGFbzo', duration: 7905, title: 'Generador de árboles procedural, con Nacho Michalowicz — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-11-10T20:38:49', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'o1YqWmOiy00PvMXWFJ2W65ThZNjesWBJMYIirOQ01agSk', duration: 6544, title: 'Introducción a los nodos de geometría, con Nacho Michalowicz — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-11-03T20:38:49', collections: ['toxi-vr', 'toxi-university'] },
    { id: 'aDEVkhCCP28l6ZG8d9AruqnBfdmBPCqaMlZA01vfWnyM', duration: 9364, title: 'Modelado de exteriores: edificio parisino y calle modular II, con Nacho Michalowicz — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-10-27T18:39:40', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'YbSeScIr2I7NY1bJrUogNRecZo8tZqXCnzxNwPJQGqA', duration: 7814, title: 'Modelado de exteriores: edificio parisino y calle modular I, con Nacho Michalowicz — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-10-20T19:05:08', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'gSLvDjrc01DoxIEyJIWRar00cQN5yKdTjplJ8x7xpemCU', duration: 8207, title: 'Introducción al modelado de exteriores: edificio parisino, con Nacho Michalowicz — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, collections: ['toxi-vr', 'toxi-university'] },
  { id: 'QqLyTeWoopNADlwAYMezmMa02x991J0101JpseHs02WNwGA', duration: 3609, title: 'Iluminación en Unity I con Nacho Michalowicz — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-10-06T18:26:43', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'jE00IywasZxwgoBKGP102m3a7TiIZ25fog68VCNhf00Uzg', duration: 1743, title: 'Iluminación en Unity II con Nacho Michalowicz — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-10-06T19:49:00', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'MBLpySzVnCNiQ701A53UNEvw2T12LmDxK00yeHfCFcfVE', duration: 2598, title: 'Introducción al texturizado y ensamblado con Nacho Michalowicz 01 — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-08T17:27:36', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'GMKwIO6JSZrspQvXnhuZNqVrP01TR00PL4aMWNMRoAHFg', duration: 5287, title: 'Introducción al texturizado y ensamblado con Nacho Michalowicz 02 — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-08T18:12:28', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'ZnTUHNdUe200Q4KcIetZCrPesk027de2f3du4RPujKsRA', duration: 213, title: 'Introducción al texturizado y ensamblado con Nacho Michalowicz 03 — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-08T19:43:14', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'ufCsKQFjiAD5mhZjfH3SUWcQDkJ5f1UhooHqQxpsnoY', duration: 411, title: 'Introducción al texturizado y ensamblado con Nacho Michalowicz 04 — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-08T19:51:48', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'x00HD0278JuHcceYeoa3ABjqT4Uq01zse02KteFCDUiMkJs', duration: 167, title: 'Introducción al texturizado y ensamblado con Nacho Michalowicz 05 — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-08T20:06:07', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'rfi2WhC6kcBOmLbSEajKBQ4nv39JM01J3uOelihD6sWM', duration: 2769, title: 'Introducción al texturizado y ensamblado con Nacho Michalowicz 06 — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-08T20:11:32', collections: ['toxi-vr', 'toxi-university'] },
  
  // ── SINCRONIZADO DESDE MUX (2026-09-03) ────────────────────
  { id: 'JgQ4jJgRFCl6H029viZJxKYum6wa3uHWfCZ4FIxSkCNg', duration: 1078.6416666666667, title: 'Introducción al modelado I con Nacho Michalowicz 03 — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-01T19:53:15', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'pa500VHh00eyZ00A8iNqhx7HRoi02zjNjFhkdttSzeeJWbs', duration: 4309.008333333333, title: 'Introducción al modelado I con Nacho Michalowicz 02 — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-01T18:37:32', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'e9kTmIKu4eAQkWbw7Y00MhMWAesefg9b7XuQPfHdGwYc', duration: 1240.3083333333334, title: 'Introducción al modelado I con Nacho Michalowicz 01 — Diseño de entornos virtuales', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-01T18:13:00', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'fKc8AjRvu4tkLDpQJnDgl00wGInHCZfPI7xKKSmLv7fI', duration: 5098, title: 'Introducción al modelado de props I con Nacho Michalowicz 01', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-15T18:32:30', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'ZnAhLHegHRllw8eEvvAcgMBuAh5dRjP8UOgAC6u02GBo', duration: 2241, title: 'Introducción al modelado de props I con Nacho Michalowicz 02', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-15T20:00:45', collections: ['toxi-vr', 'toxi-university'] },
  //{ id: 'pqQQnjfdYl5p9cuBFMr59vsX00JIfJvw9Bo5Q02QBP02ls', duration: 7.716044, title: 'intro_todo_lo_que_pueda_decir', slug: '', type: 'other', year: 2026, onTV: false, collections: [] },
  { id: '3BVE8OnOdAC02iUpm00HshLkRWnR4cQ7kFSaUEQoXR1IM', duration: 2156.154967, title: 'DISEÑO DE ENTORNOS VIRTUALES 00', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-08-26T18:45:00', collections: ['toxi-vr', 'toxi-university'] },
  { id: 'rQxbY62mGq2UQJ00zWRDXiRwBzP2vPZI9LkRLnMg8c5I', duration: 868.785544, title: 'MONIYISUS Navidad 2024', slug: '', type: 'documental', year: 2024, onTV: true, release: '2026-08-22T16:21:05', collections: ['moniyisus'] },
  { id: '01qbOU9GhCjbmhpRwaouG01r9clhtgm68O8FmGiNeL58E', duration: 66.06, title: 'Laboratorios BACON — TOXI Ads', slug: '', type: 'promocional', year: 2026, onTV: false, release: '2026-08-20T13:23:51', collections: ["toxi-ads"] },
  //{ id: 'ANZBq1q02Fl02o01cE4Mx98EhgKbt01efFSl01KD3vk8fw6Y', duration: 35.468778, title: 'micro sucesion', slug: '', type: 'other', year: 2026, onTV: false, collections: [] },
  { id: 'lMXKqJZceO4ZN1acWwwBSJH38xGDPcRrJAwH9gns56U', duration: 241.458333, title: 'Las Formas del Laberinto — Recorrido completo', slug: '', type: 'promocional', year: 2023, onTV: true, release: '2026-07-22T12:31:46', collections: ['toxi-vr'] },
  { id: '95Udf3e8O6tFwt7G7H5GQyvvEJ6K4iP00O4AhWOMd7mc', duration: 73.6, title: 'A Game of Drones — Trailer', slug: '', type: 'promocional', year: 2025, onTV: true, release: '2026-07-22T11:57:29', collections: ['toxi-gaming'] },
  { id: 'O8w7gIrfoTR2kj4RAv8NdGsuFkn19QNDej9FSDtO00q4', duration: 49.216667, title: 'Ariana Rising Live', slug: '', type: 'documental', year: 2026, onTV: false, release: '2026-07-14T19:55:18', collections: ['toxi-music'] },
  { id: 'hDFWtj8rcwELZowndiyAzn17kwwFLkmiduHBCmKM0002Q', duration: 166.416256, title: 'Ariana Grande — Supernatural', slug: '', type: 'musical', year: 2026, onTV: false, release: '2026-07-14T19:39:18', collections: ['toxi-music'] },
  { id: '9arxARfNjirOv6Q00ut00eXl6gh8h00npXjl5GI029MaFUI', duration: 1062.2416666666666, title: 'Microsoft Flight Simulator', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-06-14T15:15:05', collections: ["toxi-gaming"] },
  //{ id: 'j82rHXcxLdI34ieBvkOpCg5TN33o7MIYOccyIOSOdHc', duration: 57.189889, title: 'gurisa streamer alta', slug: '', type: 'other', year: 2026, onTV: false, collections: ['toxi-gaming'] },
  //{ id: 'V02FgKVMsMcTHxx02rE9AOHRTlbigoPmAYF8OBAXujm7Q', duration: 71.576, title: 'gurisa — gameplay alta', slug: '', type: 'other', year: 2026, onTV: false, collections: ['toxi-gaming'] },
  { id: 'ngnshlIaySF7wJtmMz1t02JZhq82Gx72vT02uFge2LpW8', duration: 110.735633, title: 'Introducción a Nucleoeléctrica Argentina - Parte 1 (Intro)', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:09:23', collections: ['toxi-university'] },
  { id: 'mSeLCTcQ015jb2FuMGZdsRstghKaSva1mQEkguA6RpL00', duration: 14.2, title: 'Introducción a Nucleoeléctrica Argentina - Parte 1', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:08:37', collections: ['toxi-university'] },
  { id: 'kxhJ9uCyyxApB9IOA4Cy4BWb32lx3Zstt2BHVEGPti8', duration: 27.360667, title: 'Introducción a Nucleoeléctrica Argentina - Parte 1 (Acierto)', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:08:41', collections: ['toxi-university'] },
  { id: 'PEALIt3vvCwLjOzgPV1NQ8G02vXcFsnb6ZbEMrOJ6wb8', duration: 16.36, title: 'Introducción a Nucleoeléctrica Argentina - Parte 2', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:08:40', collections: ['toxi-university'] },
  { id: 'zYmzGmdt00zjjgkm00XKvEZlYTeVaJLf4vrpy5PZND4pM', duration: 19.811467, title: 'Introducción a Nucleoeléctrica Argentina - Parte 1 (Error)', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:08:40', collections: ['toxi-university'] },
  { id: 'e73gUipaxinHtRUP6pQCWp2CQWK3349iAwdxN2dZgFA', duration: 40.72, title: 'Introducción a Nucleoeléctrica Argentina - Parte 3', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:09:13', collections: ['toxi-university'] },
  { id: 'K84F8v01d9ijx8JxeVqDklGe1r2kP33H02JeS00b00OKZAw', duration: 39.789756, title: 'Introducción a Nucleoeléctrica Argentina - Parte 5 (Intro)', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-24T16:07:38', collections: ['toxi-university'] },
  { id: 'S6GUNb8EnO2ANAYbsmqHYy3DKd9ZxFDHuOa4DiqKTDA', duration: 6.36, title: 'Introducción a Nucleoeléctrica Argentina - Parte 5', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:08:44', collections: ['toxi-university'] },
  { id: 'FfvoHym7IXurrSvEX1FRosf02eQFwof2200sy4lqzh3Qw', duration: 39.84, title: 'Introducción a Nucleoeléctrica Argentina - Parte 6', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:09:20', collections: ['toxi-university'] },
  { id: 'rrWevkmdoY2MlJhUKozgbgM6oSpOWKQtdE36SOV2Gag', duration: 48.8, title: 'Introducción a Nucleoeléctrica Argentina - Parte 7', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:09:10', collections: ['toxi-university'] },
  { id: '7fuK02MJ1a6UYp7n0001JA4X01e1ClIBcRDrw02mkaloWJt00', duration: 31.12, title: 'Introducción a Nucleoeléctrica Argentina - Parte 8', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:09:00', collections: ['toxi-university'] },
  { id: 'Qnuv4U4IX71z00lCf8CPq55khe7vC902FUXzL4hUBsj94', duration: 149, title: 'Introducción a Nucleoeléctrica Argentina - Parte 9', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:09:39', collections: ['toxi-university'] },
  { id: 'N502hhRMzK6GwfOJoLMms3BW6TXncTgl201LR3Itc9H5U', duration: 41.72, title: 'Introducción a Nucleoeléctrica Argentina - Parte 10', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:09:23', collections: ['toxi-university'] },
  { id: 'zF3wbGrKZLVcyqtCgCUgP01lwlSQtXtdTLhd02vJK2j2U', duration: 47.76, title: 'Introducción a Nucleoeléctrica Argentina - Parte 11', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:09:26', collections: ['toxi-university'] },
  { id: 'D0202H8xu02esa6cx5CHo9UjpZqdAjMFz9eapNkReLGZj4', duration: 37.28, title: 'Introducción a Nucleoeléctrica Argentina - Parte 12', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-05-22T20:09:33', collections: ['toxi-university'] },
  { id: 'ItlONw602zjEkhtZc7IlnI4xMuiO5KPBd4SLRF9xAWqE', duration: 942.942967, title: 'PIZZA Y PAGNI PILOTO LN', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-03-31T03:51:17', collections: ['pizza-y-pagni','toxi-streaming'] },
  { id: 'u3cvGXuJvTu3xqWh47UrbqAV2RPvVCvD5kHoo1N64LY', duration: 39.414378, title: 'PyP TEASER ROOFTOP', slug: '', type: 'promocional', year: 2026, onTV: false, release: '2026-03-15T00:32:05', collections: ['pizza-y-pagni'] },
  { id: 'k5WwHsdgrHNOzSdhUDGjjRVsK02u00WPQgQKhgYUYDtbk', duration: 104.020589, title: 'REINICIA', slug: '', type: 'promocional', year: 2026, onTV: true, release: '2026-03-07T03:01:14', collections: ["toxi-ads"] },
  { id: '2EFUXtMAx4u7QFmnXYC01P00cgpa4z02QqKVgSAkcuqYpg', duration: 101.551467, title: 'Hedonismo y Seducción 1', slug: '', type: 'promocional', year: 2026, onTV: true, release: '2026-03-07T03:00:42', collections: ["toxi-teatro"] },
  { id: 'XDIDz4TQ34vozsemiHeyuzMi6OuqQR7oAB1HHaVCIOA', duration: 166.541378, title: 'Hedonismo y Seducción 2', slug: '', type: 'promocional', year: 2026, onTV: true, release: '2026-03-07T03:00:29', collections: ["toxi-teatro"] },
  //{ id: 'E3b021s023Mdu65576vdhrby5yciv8SrPeFdy96LZOOas', duration: 2575.533333, title: 'MONIYISUS entrevistan a Maxi Mancuso', slug: '', type: 'other', year: 2024, onTV: true, collections: ['toxi-streaming','moniyisus'] },
  //{ id: '2yiwT02f7uhnx6yX01qo4b52iffRv8CSVqyMBsYNR02zLY', duration: 1333.457133, title: 'IDA', slug: '', type: 'other', year: null, onTV: true, collections: ['toxi-films'] },
  //{ id: '00Q01vS01Gq6AVeh8BpZtr01drAKZeyRM9lXOZ7qt7t5hSI', duration: 527.6194888888889, title: 'Planta creciendo', slug: '', type: 'other', year: 2026, onTV: true, collections: [] },
  //{ id: 'yuhrH9kKyhAFks02wADp5s6ilPBdNTOCR8DPCWZf1Dfg', duration: 261.0569222222222, title: 'Planta creciendo 2', slug: '', type: 'other', year: 2026, onTV: true, collections: [] },
  { id: 'M00TY2CGCrZwW2KJu012sRVVRLyng00qIPB7018VA5zZm00M', duration: 11014, title: 'Masterclass de Streaming — Juan Manuel Cafferata (TOXI University)', slug: '', type: 'vivo', year: 2024, onTV: true, release: '2026-09-07T14:37:20', collections: ['toxi-streaming', 'toxi-university'] },
  { id: 'g2eZPBH3NFC0200PPn6G300KXzwEsAxO00dsjCwpoYNpOpg', duration: 330, title: 'TOXI MEDIA NOTICIAS — Ley de financiamiento universitario con Renato Brandán', slug: '', type: 'documental', year: 2026, onTV: true, release: '2026-09-15T15:52:31', collections: ['toxi-streaming','toxi-noticias'] },
  
  // ── SUBIDOS A MUX (2026-09-16) ───────────────────────
  { id: 'PJtP401yPNb007io3WGUomDjxgGZjOSpoLhriXNqdEJ1s', duration: 93.361133, title: 'CasanChef — Ads', slug: '', type: 'promocional', year: 2025, onTV: true, release: '2026-09-21T17:04:00', collections: ["toxi-ads"] },
  { id: '00pA1dk00X54aUjc00nFaTQXR01LurjpxWdu7gJ01tjq003Ec', duration: 102.1, title: 'Lohada — Ads', slug: '', type: 'promocional', year: 2024, onTV: true, release: '2026-09-21T17:05:19', collections: ["toxi-ads"] },
  { id: 'fKFf02bTYmwt501ZXHAw02HTQw00V41XCx02XpOydfeAZguE', duration: 67.108711, title: 'Los Peques — Ads', slug: '', type: 'promocional', year: 2023, onTV: true, release: '2026-09-21T17:07:07', collections: ["toxi-ads"] },
  { id: 'PWcqafns46G4zGwK917B17PCfqHK6yrRiSRYXTCHX6E', duration: 732.0041, title: 'Mundo PEGSA Recorrido completo — TOXI VR', slug: '', type: 'promocional', year: 2024, onTV: true, release: '2026-09-21T17:08:12', collections: ["toxi-vr"] },
  { id: 'CvSP9gnFh00YLNrAyXDH2FNTe7KF75t7QHPwvk01s7sqg', duration: 115.698922, title: 'Regenera LATAM — Ads', slug: '', type: 'promocional', year: 2024, onTV: true, release: '2026-09-21T17:08:41', collections: ["toxi-ads"] },
  { id: 'R02yTBasV7nJrO2LdKfjvldZtTZ3tKBvBiMsIA026jsQU', duration: 57.307256, title: 'Regenera Latam - Juan Magnoni — Ads', slug: '', type: 'promocional', year: 2024, onTV: true, release: '2026-09-21T17:08:56', collections: ["toxi-ads"] },
  { id: 'phKB01Iy5QUGrJYY6UPf3fdZ4Es1xRh6Al4cqDwnd31s', duration: 116.6, title: 'Sedal LookIAte  — Ads', slug: '', type: 'promocional', year: 2025, onTV: true, release: '2026-09-21T17:09:11', collections: ["toxi-ads"] },

    { id: 'jqlJGJ4J9C44U3fYMLmxPw39eo5d21Pxoseaxz00iCfM', duration: 150, title: 'Ensayo para una ciudad — Dolores Casares', slug: '', type: 'promocional', year: 2026, onTV: true, release: '2026-10-01T09:48:16', collections: ["toxi-ads"] },

    { id: 'hE01Gd4qiaOQv9U029sfRefnM7zstvKsM024FVtTghN9ME', duration: 22816, title: 'TOXI Print I — TOXI Print', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-14T13:17:45', collections: ["toxi-print"] },
    { id: 'a8UbsWCXgBPAnyBEiQV9MsRt6UG8A6nPv02eMehtjF8g', duration: 43164, title: 'TOXI Print II — TOXI Print', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-14T20:03:47', collections: ["toxi-print"] },
    { id: 'uv75NaE027202qu2ebSpg3AVtCzmGUgEqFPiKgRDya7q00', duration: 26578, title: 'TOXI Print III — TOXI Print', slug: '', type: 'vivo', year: 2026, onTV: true, release: '2026-09-15T08:03:54', collections: ["toxi-print"] },

];

const getCollections = (video) => [
  video.onTV ? 'tv' : null,
  video.onRadio ? 'radio' : null,
  video.type,
  ...(video.collections || []),
].filter(Boolean);

const thumbnailTime = (video) => {
  if (!video.duration || video.duration <= 2) return 1;
  const hash = [...video.id].reduce((value, character) => ((value * 31) + character.charCodeAt(0)) >>> 0, 7);
  const safeDuration = Math.max(1, video.duration - 2);
  return Math.max(1, Math.min(video.duration - 1, Math.round(1 + (hash % Math.floor(safeDuration)))));
};

export const CONTENT = CONTENT_SOURCE.map(video => ({
  ...video,
  thumbnailTime: video.thumbnailTime ?? thumbnailTime(video),
  collections: getCollections(video),
}));

/** �ndice de contenido agrupado por colecci�n. Un video puede aparecer en varias. */
export const COLLECTIONS = CONTENT.reduce((collections, video) => {
  video.collections.forEach(collection => {
    if (!collections[collection]) collections[collection] = [];
    collections[collection].push(video);
  });
  return collections;
}, {});

/** Solo los videos marcados onTV: true, en orden para la playlist del canal */
export const TV_PLAYLIST = CONTENT.filter(v => v.onTV && v.title);

/** Playlist de Radio Toxi: contenido de largo aliento */
export const RADIO_PLAYLIST = CONTENT.filter(v => v.onRadio && v.duration > 0);