// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { readFileSync } from "fs";

// Plugin Heading Badges
import starlightHeadingBadges from "starlight-heading-badges";
// Plugin Sidebar Topics
import starlightSidebarTopics from "starlight-sidebar-topics";
// Plugin Algolia DocSearch
import starlightDocSearch from "@astrojs/starlight-docsearch";
// Plugin Link Validator
import starlightLinksValidator from "starlight-links-validator";
// Plugin Mermaid
import mermaid from "astro-mermaid";

// Expressive Code Plugins
import { pluginCodeOutput } from "./src/ec-output-plugin.ts";
import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";

// Support for MathJax
import remarkMath from "remark-math";
import rehypeMathJax from "rehype-mathjax";
import { unified } from "@astrojs/markdown-remark";

// Vercel Adapter
import vercel from "@astrojs/vercel";

// Tailwind CSS Support
import tailwindcss from "@tailwindcss/vite";

// Og Image Link
const site = "https://pc.pablopl.dev/";
const ogUrl = new URL("og.jpg?v=1", site).href;
const ogImageAlt =
  "Una web open source con apuntes y ejercicios resueltos de las diferentes asignaturas que componen el Grado de Enxeñería Informática da Universidade da Coruña.";

// https://astro.build/config
export default defineConfig({
  site: "https://pc.pablopl.dev",
  output: "static",
  adapter: vercel({
    webAnalytics: { enabled: true },
    imageService: false,
    devImageService: "sharp",
  }),
  integrations: [
    mermaid({ autoTheme: true }),
    starlight({
      title: "Pásame el Código",
      description:
        "Una web open source con apuntes y ejercicios resueltos de las diferentes asignaturas que componen el Grado de Enxeñería Informática da Universidade da Coruña.",
      lastUpdated: true,
      defaultLocale: "root",
      locales: {
        root: {
          label: "Español",
          lang: "es-ES",
        },
        // Locales are work in progress
        //'en': {
        //  label: 'English',
        //  lang: 'en',
        //},
        //'gl': {
        //  label: 'Galego',
        //  lang: 'gl-ES',
        //},
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/TeenBiscuits/Pasame-Codigo",
        },
        { icon: "x.com", label: "X", href: "https://x.com/pabloportasl" },
        {
          icon: "linkedin",
          label: "LinkedIn",
          href: "https://www.linkedin.com/in/pabloportaslopez/",
        },
        { icon: "email", label: "Email", href: "mailto:pablo.portas@udc.es" },
      ],
      logo: {
        src: "./src/assets/logo.svg",
      },
      favicon: "/favicon.svg",
      head: [
        // Favicon and Meta Tags
        {
          tag: "link",
          attrs: {
            rel: "icon",
            type: "image/png",
            href: "/favicon-96x96.png",
            sizes: "96x96",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "icon",
            type: "image/svg+xml",
            href: "/favicon.svg",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "shortcut icon",
            href: "/favicon.ico",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "apple-touch-icon",
            href: "/apple-touch-icon.png",
            sizes: "180x180",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "apple-mobile-web-app-title",
            content: "Pásame el Código",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "manifest",
            href: "/site.webmanifest",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "author",
            content: "Pablo Portas López",
          },
        },
        {
          tag: "meta",
          attrs: { property: "og:image", content: ogUrl },
        },
        {
          tag: "meta",
          attrs: { property: "og:image:alt", content: ogImageAlt },
        },
        {
          tag: "script",
          attrs: {
            async: true,
            src: "https://analytics.ahrefs.com/analytics.js",
            "data-key": "41AHUOkOrsmT26f+Ow8zaQ",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "preconnect",
            href: "https://IOKSWSAQ8F-dsn.algolia.net",
            crossorigin: "",
          },
        },
        // Self Hosted Umami Analytics
        {
          tag: "script",
          attrs: {
            defer: true,
            "data-website-id": "6a0d1093-b07e-4519-af78-e2c5ba69021b",
            "data-domains": "pc.pablopl.dev",
            "data-performance": "true",
            src: "https://analytics.pablopl.dev/script.js",
          },
        },
      ],
      editLink: {
        baseUrl: "https://github.com/TeenBiscuits/Pasame-Codigo/edit/main/",
      },
      customCss: ["./src/styles/global.css", "./src/assets/custom.css"],
      expressiveCode: {
        plugins: [pluginCodeOutput(), pluginCollapsibleSections()],
        shiki: {
          langs: [JSON.parse(readFileSync("./src/pseudocodigo.json", "utf-8"))],
        },
        defaultProps: {
          collapseStyle: "collapsible-auto",
        },
      },
      plugins: [
        starlightHeadingBadges(),
        starlightLinksValidator({
          errorOnInvalidHashes: false,
        }),
        starlightDocSearch({
          appId: "IOKSWSAQ8F",
          apiKey: "d2bec8d00c3ced7fc84273265aeab2c1",
          indexName: "pc",
          insights: true,
        }),
        starlightSidebarTopics([
          {
            label: "Comienza Aquí",
            link: "/intro/",
            icon: "open-book",
            items: [
              "intro/readme",
              "intro/contribuir",
              "intro/code_of_conduct",
              {
                label: "Licencias",
                items: [{ autogenerate: { directory: "intro/licencias" } }],
                collapsed: true,
              },
              {
                label: "Privacidad",
                items: [{ autogenerate: { directory: "intro/legal" } }],
              },
            ],
          },
          {
            label: "Programación I",
            link: "/prouno/",
            icon: "seti:c",
            items: [
              {
                label: "Apuntes",
                items: [{ autogenerate: { directory: "prouno/apuntes" } }],
              },
              {
                label: "Boletines",
                items: [{ autogenerate: { directory: "prouno/boletines" } }],
              },
            ],
          },
          {
            label: "Programación II",
            link: "/prodos/",
            icon: "seti:c",
            items: [
              {
                label: "Código y más",
                items: [
                  {
                    label: "Wiki de Dani Callero",
                    link: "https://wiki.danicallero.es/Universidad/Programación-2/",
                    badge: { text: "Apuntes", variant: "note" },
                  },
                  {
                    label: "FerLS/PRO2",
                    link: "https://github.com/FerLS/PRO2",
                    badge: { text: "GitHub", variant: "tip" },
                  },
                ],
              },
              {
                label: "Apuntes",
                badge: { text: "Descontinuados", variant: "caution" },
                items: [{ autogenerate: { directory: "prodos/apuntes" } }],
              },
            ],
          },
          {
            label: "Algoritmos",
            link: "/algo/",
            icon: "seti:clock",
            items: [
              {
                label: "Implementaciones",
                items: [
                  { autogenerate: { directory: "algo/implementaciones" } },
                ],
              },
              {
                label: "Prácticas y Exámenes",
                items: [
                  {
                    label: "TeenBiscuits/Practicas-Algo",
                    link: "https://github.com/TeenBiscuits/Practicas-Algo",
                    badge: { text: "GitHub", variant: "tip" },
                  },
                  {
                    label: "migueldeoleiros/examen-algoritmos",
                    link: "https://github.com/migueldeoleiros/examen-algoritmos",
                    badge: { text: "GitHub", variant: "tip" },
                  },
                  {
                    label: "migueldeoleiros/Algoritmos",
                    link: "https://github.com/migueldeoleiros/Algoritmos",
                    badge: { text: "GitHub", variant: "tip" },
                  },
                  {
                    label: "JavierFreireBouzas/Algoritmos-FIC-UDC",
                    link: "https://github.com/JavierFreireBouzas/Algoritmos-FIC-UDC",
                    badge: { text: "GitHub", variant: "tip" },
                  },
                  {
                    label: "CValle_/gei2/Algo",
                    link: "https://gitlab.com/CValle_/gei2/-/tree/main/Algo",
                    badge: { text: "GitLab", variant: "tip" },
                  },
                ],
              },
            ],
          },
          {
            label: "Diseño de Software",
            link: "/deese/",
            icon: "seti:java",
            items: [
              {
                label: "Apuntes",
                items: [{ autogenerate: { directory: "deese/apuntes" } }],
              },
              {
                label: "Ejercicios Resueltos",
                items: [
                  {
                    label: "emosqueira/Ejercicios-DS",
                    link: "https://github.com/emosqueira/Ejercicios-DS",
                    badge: { text: "GitHub", variant: "tip" },
                  },
                ],
              },
            ],
          },
          {
            label: "Paradigmas de la Programación",
            link: "/pepe/",
            icon: "seti:ocaml",
            items: [
              {
                label: "Apuntes",
                items: [{ autogenerate: { directory: "pepe/apuntes" } }],
              },
              {
                label: "Código en OCamel",
                items: [
                  {
                    label: "Xabiguitian/apuntesPP",
                    link: "https://github.com/Xabiguitian/apuntesPP",
                    badge: { text: "GitHub", variant: "tip" },
                  },
                  {
                    label: "TeenBiscuits/Practicas-PP",
                    link: "https://github.com/TeenBiscuits/Practicas-PP",
                    badge: { text: "GitHub", variant: "tip" },
                  },
                  {
                    label: "Xabiguitian/Practicas_PP",
                    link: "https://github.com/Xabiguitian/Practicas_PP",
                    badge: { text: "GitHub", variant: "tip" },
                  },
                  {
                    label: "antonlnz/PP",
                    link: "https://github.com/antonlnz/PP",
                    badge: { text: "GitHub", variant: "tip" },
                  },
                  {
                    label: "migueldeoleiros/PP",
                    link: "https://github.com/migueldeoleiros/PP",
                    badge: { text: "GitHub", variant: "tip" },
                  },
                  {
                    label: "CValle_/gei2/PP",
                    link: "https://gitlab.com/CValle_/gei2/-/tree/main/PP",
                    badge: { text: "GitLab", variant: "tip" },
                  },
                ],
              },
            ],
          },
          {
            label: "Bases de Datos",
            link: "/bede/",
            icon: "seti:db",
            items: [
              {
                label: "Apuntes",
                items: [{ autogenerate: { directory: "bede/apuntes" } }],
              },
              {
                label: "Otros apuntes y demás",
                items: [
                  {
                    label: "WW3 Schools SQL",
                    link: "https://www.w3schools.com/sql",
                  },
                ],
              },
            ],
          },
          {
            label: "Sistemas Operativos",
            link: "/eseo/",
            icon: "laptop",
            items: [
              {
                label: "Prácticas y más",
                items: [
                  {
                    label: "TeenBiscuits/Practicas-SO",
                    link: "https://github.com/TeenBiscuits/Practicas-SO",
                  },
                ],
              },
            ],
          },
          {
            label: "Metodologías de Desarrollo",
            link: "/med/",
            icon: "puzzle",
            items: [
              {
                label: "Apuntes",
                items: [{ autogenerate: { directory: "med/apuntes" } }],
              },
            ],
          },
          {
            label: "Herramientas de Desarrollo",
            link: "/efede/",
            icon: "setting",
            items: [
              {
                label: "Apuntes",
                items: [{ autogenerate: { directory: "efede/apuntes" } }],
              },
            ],
          },
          {
            label: "Pásame Exámenes",
            link: "https://pe.pablopl.dev?utm_source=pasame-codigo&utm_medium=toc&utm_campaign=pasame-examenes",
            icon: "approve-check-circle",
          },
        ]),
      ],
      components: {
        SkipLink: "./src/components/SkipLink.astro",
      },
      disable404Route: true,
    }),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeMathJax],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Mermaid.js genera intencionadamente un chunk grande y se carga bajo demanda.
      chunkSizeWarningLimit: 700,
    },
  },
});
