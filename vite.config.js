import { defineConfig } from 'vite';
import { readdirSync } from 'fs';
import { resolve, relative } from 'path';
import { VitePWA } from 'vite-plugin-pwa';

const universityDir = resolve(__dirname, 'university');
const universityPages = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? universityPages(resolve(dir, entry.name))
      : entry.name.endsWith('.html') ? [resolve(dir, entry.name)] : []
  );
const universityInputs = Object.fromEntries(
  universityPages(universityDir).map((file) => [
    `university_${relative(universityDir, file).replace(/\.html$/, '').replace(/[\\/]/g, '_')}`,
    file,
  ])
);

export default defineConfig({
  base: './',
  server: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: true
  },
  plugins: [
    VitePWA({
      base: '/',
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.js',
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      devOptions: {
        enabled: true,
        type: 'module'
      },
      injectManifest: {
        // Never precache HTML: pages must always come from the network so
        // users get the newest deploy immediately (SW-cached HTML was the
        // reason users saw stale versions outside incognito).
        globPatterns: ['**/*.{js,css,png,svg,ico,glb,mp3,otf}'],
        globIgnores: ['**/*.html'],
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024
      },
      includeAssets: ['world.svg', 'logo.glb'],
      manifest: {
        name: 'TOXI Media',
        short_name: 'TOXIMedia',
        description: 'Digital Ocean Three.js Scene',
        theme_color: '#000000',
        background_color: '#000000',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        orientation: 'portrait',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        main: resolve(__dirname, 'main.html'),
        earth: resolve(__dirname, 'earth.html'),
        line: resolve(__dirname, 'line.html'),
        point: resolve(__dirname, 'point.html'),
        app: resolve(__dirname, 'app.html'),
        store: resolve(__dirname, 'store.html'),
        hotelOriente: resolve(__dirname, 'hotel-oriente.html'),
        elo: resolve(__dirname, 'elo.html'),
        advoluta: resolve(__dirname, 'advoluta.html'),
        conradoHerzfeld: resolve(__dirname, 'conrado-herzfeld.html'),
        detectiveNoir: resolve(__dirname, 'detective-noir.html'),
        hedonismoYSeduccion: resolve(__dirname, 'hedonismo-y-seduccion.html'),
        university: resolve(__dirname, 'university.html'),
        disenoEntornosVirtuales: resolve(__dirname, 'university/diseno-entornos-virtuales.html'),
        ...universityInputs,
        plantform: resolve(__dirname, 'plantform.html'),
        tv: resolve(__dirname, 'tv.html'),
        felizAnoToxi: resolve(__dirname, 'feliz-ano-toxi.html'),
        noticias: resolve(__dirname, 'noticias.html'),
        zapping: resolve(__dirname, 'zapping.html'),
        privacyPolicy: resolve(__dirname, 'privacy-policy.html'),
        privacyPublicador: resolve(__dirname, 'privacy-publicador.html'),
        about: resolve(__dirname, 'about.html'),
        venadoTuertoElMusical: resolve(__dirname, 'venado-tuerto-el-musical.html'),
        trabajos: resolve(__dirname, 'trabajos/index.html'),
        trabajosEscaneo4d: resolve(__dirname, 'trabajos/escaneo-4d.html'),
        trabajosGaussianSplats: resolve(__dirname, 'trabajos/gaussian-splats.html'),
        trabajosInfraestructura: resolve(__dirname, 'trabajos/infraestructura-digital.html'),
        trabajosJardineria: resolve(__dirname, 'trabajos/jardineria-sintropica.html'),
        trabajosSonido: resolve(__dirname, 'trabajos/sonido-post-audio.html'),
        trabajosLlms: resolve(__dirname, 'trabajos/pipelines-llms.html'),
        trabajosEntornos: resolve(__dirname, 'trabajos/entornos-escenicos.html'),
        trabajosPrensa: resolve(__dirname, 'trabajos/prensa-medios.html'),
        tareas: resolve(__dirname, 'tareas/index.html'),
        tareasAdvoluta: resolve(__dirname, 'tareas/advoluta.html'),
        tareasMers: resolve(__dirname, 'tareas/mers.html'),
        games: resolve(__dirname, 'games.html'),
        notaConstante: resolve(__dirname, 'nota-constante.html'),
        otroDiaEnLaRed: resolve(__dirname, 'otro-dia-en-la-red.html'),
        detrasDeLasRisas: resolve(__dirname, 'detras-de-las-risas.html'),
        audiont: resolve(__dirname, 'audiont.html'),
        creditos: resolve(__dirname, 'creditos.html'),
        radio: resolve(__dirname, 'radio.html'),
        wiki: resolve(__dirname, 'wiki.html'),
        onboarding: resolve(__dirname, 'onboarding.html'),
        matriz: resolve(__dirname, 'matriz.html'),
        xploraNightLive: resolve(__dirname, 'xplora-night-live.html'),
        xploraNightLiveOverlayCountdown: resolve(__dirname, 'xplora-night-live-overlay-countdown.html'),
        mersVlog: resolve(__dirname, 'mers-vlog.html'),
        mersVlogCast: resolve(__dirname, 'mers-vlog-cast.html'),
        vr: resolve(__dirname, 'vr.html'),
        'vr-obras': resolve(__dirname, 'vr-obras.html'),
        reporteXimena: resolve(__dirname, 'reporte-ximena.html'),
        schedule: resolve(__dirname, 'schedule.html'),
        turingAdmin: resolve(__dirname, 'turing-admin.html'),
        turing: resolve(__dirname, 'turing.html'),
        weWillRockYou: resolve(__dirname, 'we-will-rock-you.html'),
        print: resolve(__dirname, 'print.html'),
        content: resolve(__dirname, 'content.html'),
        player: resolve(__dirname, 'player.html'),
        laberintoNatal: resolve(__dirname, 'laberinto-natal.html'),
        numeros: resolve(__dirname, 'numeros.html'),
        ar: resolve(__dirname, 'ar.html'),
        theGuemesA: resolve(__dirname, 'games/the-guemes/a/index.html'),
        theGuemesB: resolve(__dirname, 'games/the-guemes/b/index.html'),
        theGuemesBB: resolve(__dirname, 'games/the-guemes/b/b/index.html'),
        theGuemesAAA: resolve(__dirname, 'games/the-guemes/a/a/a/index.html'),
        theGuemesBBB: resolve(__dirname, 'games/the-guemes/b/b/b/index.html'),
      },
    },
  },
});
