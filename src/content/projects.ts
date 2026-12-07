import type { Locale } from "@/lib/i18n";
import type { ProjectsContent } from "./types";

export const projectsCopy = {
  "en": {
    "projects": {
      "tagsLabel": "Technologies and topics",
      "sourceCode": "Source code",
      "liveDemo": "Live demo",
      "eyebrow": "AREAS OF WORK",
      "title": "From intelligent systems to useful products.",
      "description": "A snapshot of the problems and technologies I’m focusing on. More detailed project case studies will be added as they are ready.",
      "items": [
        {
          "id": "imapMailMcp",
          "title": "IMAP Mail MCP",
          "imageAlt": "Diagram linking ChatGPT or Codex to an IMAP mailbox through MCP and PHP",
          "description": "Search and read IMAP email from ChatGPT or Codex with read-only access. An MCP server on a private ChatGPT Site connects to a PHP bridge on shared hosting, with no email forwarding or Node.js required on the host.",
          "tags": ["MCP", "PHP", "IMAP", "JavaScript"]
        },
        {
          "id": "counterJavaScript",
          "title": "Counter JavaScript",
          "imageAlt": "Screenshot of the Counter JavaScript project",
          "description": "A small responsive counter with controls generated dynamically in vanilla JavaScript to increment, decrement or reset the value.",
          "tags": [
            "HTML",
            "CSS · Sass",
            "Vanilla JavaScript",
            "DOM"
          ]
        },
        {
          "id": "bookFinder",
          "title": "Book Finder",
          "imageAlt": "Screenshot of the Book Finder project",
          "description": "A JavaScript single-page app for finding books by subject, browsing paginated results and opening a fuller description for each title.",
          "tags": [
            "JavaScript",
            "Sass",
            "Webpack",
            "Babel"
          ]
        },
        {
          "id": "phpRestApi",
          "title": "PHP REST API",
          "imageAlt": "Screenshot of the PHP REST API project",
          "description": "A native PHP and MySQL REST API for managing courses and subjects through a many-to-many data model, with a browser playground for trying CRUD requests.",
          "tags": [
            "PHP 8.4",
            "MySQL · PDO",
            "REST API",
            "CRUD"
          ]
        },
        {
          "id": "reactNyTimesClone",
          "title": "React New York Times Clone",
          "imageAlt": "Screenshot of the React NY Times Clone project",
          "description": "A React single-page app that recreates the New York Times browsing experience, with sections and search. Originally built with the NYT API, the demo now uses fictional articles.",
          "tags": [
            "React",
            "Context API",
            "Axios",
            "NYT API"
          ]
        },
        {
          "id": "personalWebsiteV1",
          "title": "Personal Website v1",
          "imageAlt": "Screenshot of the first version of my personal website",
          "description": "An earlier static, multi-page portfolio introducing my profile, skills and work. It uses locally hosted fonts, SVG assets and a rotating JavaScript introduction.",
          "tags": [
            "HTML5 · CSS3",
            "Sass · SCSS",
            "JavaScript",
            "SVG"
          ]
        },
        {
          "id": "personalWebsiteV2",
          "title": "Personal Website v2",
          "imageAlt": "Screenshot of the home page of the second version of my personal website",
          "description": "The source of this multilingual portfolio, built with the Next.js App Router, TypeScript and Tailwind CSS 4, then exported as static pages in English, Italian and Spanish.",
          "tags": [
            "Next.js App Router",
            "TypeScript",
            "Tailwind CSS 4",
            "Static export"
          ]
        },
        {
          "id": "hostList",
          "title": "HostList",
          "imageAlt": "Screenshot of HostList, a local-first host directory and analysis tool",
          "description": "A local-first host directory that stores profiles captured from a Firefox demo in SQLite and supports explainable deterministic or optional AI-assisted analysis.",
          "tags": [
            "Next.js",
            "SQLite",
            "Firefox extension",
            "AI analysis"
          ]
        },
        {
          "id": "driveSync",
          "title": "DriveSync",
          "imageAlt": "Illustration of a phone and cloud connected by synchronization arrows",
          "description": "An experimental Flutter app for syncing Android folders with Google Drive, with folder selection, sync previews and manual uploads.",
          "tags": [
            "Flutter",
            "Android",
            "Google Drive API",
            "SQLite"
          ]
        }
      ],
      "github": "Explore my GitHub repositories"
    }
  },
  "it": {
    "projects": {
      "tagsLabel": "Tecnologie e argomenti",
      "sourceCode": "Codice sorgente",
      "liveDemo": "Demo online",
      "eyebrow": "AREE DI LAVORO",
      "title": "Dai sistemi intelligenti a prodotti utili.",
      "description": "Una panoramica dei problemi e delle tecnologie su cui mi sto concentrando. Aggiungerò casi studio più dettagliati man mano che saranno pronti.",
      "items": [
        {
          "id": "imapMailMcp",
          "title": "IMAP Mail MCP",
          "imageAlt": "Schema del collegamento tra ChatGPT o Codex e una casella IMAP tramite MCP e PHP",
          "description": "Cerca e leggi le email IMAP da ChatGPT o Codex in sola lettura. Un server MCP su ChatGPT Sites privato comunica con un bridge PHP su hosting condiviso, senza inoltro delle email né Node.js sull’hosting.",
          "tags": ["MCP", "PHP", "IMAP", "JavaScript"]
        },
        {
          "id": "counterJavaScript",
          "title": "Counter JavaScript",
          "imageAlt": "Schermata del progetto Counter JavaScript",
          "description": "Un contatore responsive con controlli creati dinamicamente in JavaScript vanilla per aumentare, diminuire o azzerare il valore.",
          "tags": [
            "HTML",
            "CSS · Sass",
            "JavaScript vanilla",
            "DOM"
          ]
        },
        {
          "id": "bookFinder",
          "title": "Book Finder",
          "imageAlt": "Schermata del progetto Book Finder",
          "description": "Una single-page app JavaScript per cercare libri per argomento, consultare risultati paginati e aprire una descrizione più completa di ogni titolo.",
          "tags": [
            "JavaScript",
            "Sass",
            "Webpack",
            "Babel"
          ]
        },
        {
          "id": "phpRestApi",
          "title": "PHP REST API",
          "imageAlt": "Schermata del progetto PHP REST API",
          "description": "Un’API REST in PHP nativo e MySQL per gestire corsi e materie con una relazione molti-a-molti, accompagnata da un playground browser per provare le operazioni CRUD.",
          "tags": [
            "PHP 8.4",
            "MySQL · PDO",
            "REST API",
            "CRUD"
          ]
        },
        {
          "id": "reactNyTimesClone",
          "title": "React New York Times Clone",
          "imageAlt": "Schermata del progetto React NY Times Clone",
          "description": "Single-page app in React che ricrea l’esperienza di navigazione del New York Times, con sezioni e ricerca. Nata con l’integrazione dell’API del NYT, oggi la demo usa articoli fittizi.",
          "tags": [
            "React",
            "Context API",
            "Axios",
            "NYT API"
          ]
        },
        {
          "id": "personalWebsiteV1",
          "title": "Personal Website v1",
          "imageAlt": "Schermata della prima versione del mio sito personale",
          "description": "Una precedente versione statica e multipagina del mio portfolio, con profilo, competenze e lavori. Include font ospitati in locale, asset SVG e un’introduzione JavaScript a rotazione.",
          "tags": [
            "HTML5 · CSS3",
            "Sass · SCSS",
            "JavaScript",
            "SVG"
          ]
        },
        {
          "id": "personalWebsiteV2",
          "title": "Personal Website v2",
          "imageAlt": "Schermata della home della seconda versione del mio sito personale",
          "description": "Il codice sorgente di questo portfolio multilingue, sviluppato con Next.js App Router, TypeScript e Tailwind CSS 4 ed esportato come pagine statiche in inglese, italiano e spagnolo.",
          "tags": [
            "Next.js App Router",
            "TypeScript",
            "Tailwind CSS 4",
            "Export statico"
          ]
        },
        {
          "id": "hostList",
          "title": "HostList",
          "imageAlt": "Schermata di HostList, uno strumento locale per consultare e analizzare organizzazioni ospitanti",
          "description": "Una directory locale di organizzazioni ospitanti che salva in SQLite i profili acquisiti da una demo con Firefox e permette di analizzarli con metodi deterministici o AI opzionale.",
          "tags": [
            "Next.js",
            "SQLite",
            "Estensione Firefox",
            "Analisi AI"
          ]
        },
        {
          "id": "driveSync",
          "title": "DriveSync",
          "imageAlt": "Illustrazione di un telefono e un cloud collegati da frecce di sincronizzazione",
          "description": "Applicazione Flutter sperimentale per sincronizzare cartelle Android con Google Drive, con selezione delle cartelle, anteprima e caricamenti manuali.",
          "tags": [
            "Flutter",
            "Android",
            "Google Drive API",
            "SQLite"
          ]
        }
      ],
      "github": "Esplora i repository su GitHub"
    }
  },
  "es": {
    "projects": {
      "tagsLabel": "Tecnologías y temas",
      "sourceCode": "Código fuente",
      "liveDemo": "Demo en vivo",
      "eyebrow": "ÁREAS DE TRABAJO",
      "title": "De los sistemas inteligentes a productos útiles.",
      "description": "Una muestra de los problemas y tecnologías en los que me estoy enfocando. Añadiré casos de estudio más detallados cuando estén listos.",
      "items": [
        {
          "id": "imapMailMcp",
          "title": "IMAP Mail MCP",
          "imageAlt": "Diagrama de conexión entre ChatGPT o Codex y un buzón IMAP mediante MCP y PHP",
          "description": "Busca y lee correos IMAP desde ChatGPT o Codex en modo de solo lectura. Un servidor MCP en un sitio privado de ChatGPT se conecta a un puente PHP en un alojamiento compartido, sin reenviar correos ni instalar Node.js en el alojamiento.",
          "tags": ["MCP", "PHP", "IMAP", "JavaScript"]
        },
        {
          "id": "counterJavaScript",
          "title": "Counter JavaScript",
          "imageAlt": "Captura de pantalla del proyecto Counter JavaScript",
          "description": "Un contador responsive con controles generados dinámicamente en JavaScript vanilla para incrementar, reducir o reiniciar el valor.",
          "tags": [
            "HTML",
            "CSS · Sass",
            "JavaScript vanilla",
            "DOM"
          ]
        },
        {
          "id": "bookFinder",
          "title": "Book Finder",
          "imageAlt": "Captura de pantalla del proyecto Book Finder",
          "description": "Una aplicación JavaScript de una sola página para buscar libros por tema, recorrer resultados paginados y abrir una descripción más completa de cada título.",
          "tags": [
            "JavaScript",
            "Sass",
            "Webpack",
            "Babel"
          ]
        },
        {
          "id": "phpRestApi",
          "title": "PHP REST API",
          "imageAlt": "Captura de pantalla del proyecto PHP REST API",
          "description": "Una API REST con PHP nativo y MySQL para gestionar cursos y asignaturas mediante una relación muchos-a-muchos, con un playground web para probar operaciones CRUD.",
          "tags": [
            "PHP 8.4",
            "MySQL · PDO",
            "REST API",
            "CRUD"
          ]
        },
        {
          "id": "reactNyTimesClone",
          "title": "React New York Times Clone",
          "imageAlt": "Captura de pantalla del proyecto React NY Times Clone",
          "description": "Aplicación de página única en React que recrea la experiencia de navegación de The New York Times, con secciones y buscador. Originalmente integraba la API del NYT; ahora la demo utiliza artículos ficticios.",
          "tags": [
            "React",
            "Context API",
            "Axios",
            "API de NYT"
          ]
        },
        {
          "id": "personalWebsiteV1",
          "title": "Personal Website v1",
          "imageAlt": "Captura de pantalla de la primera versión de mi sitio personal",
          "description": "Una versión anterior, estática y multipágina de mi portfolio, con perfil, habilidades y trabajos. Incluye fuentes locales, recursos SVG y una introducción JavaScript rotativa.",
          "tags": [
            "HTML5 · CSS3",
            "Sass · SCSS",
            "JavaScript",
            "SVG"
          ]
        },
        {
          "id": "personalWebsiteV2",
          "title": "Personal Website v2",
          "imageAlt": "Captura de la página de inicio de la segunda versión de mi sitio personal",
          "description": "El código de este portfolio multilingüe, desarrollado con Next.js App Router, TypeScript y Tailwind CSS 4 y exportado como páginas estáticas en inglés, italiano y español.",
          "tags": [
            "Next.js App Router",
            "TypeScript",
            "Tailwind CSS 4",
            "Exportación estática"
          ]
        },
        {
          "id": "hostList",
          "title": "HostList",
          "imageAlt": "Captura de pantalla de HostList, una herramienta local para explorar y analizar organizaciones anfitrionas",
          "description": "Un directorio local de organizaciones anfitrionas que guarda en SQLite perfiles capturados desde una demo con Firefox y permite analizarlos con métodos deterministas o IA opcional.",
          "tags": [
            "Next.js",
            "SQLite",
            "Extensión Firefox",
            "Análisis de IA"
          ]
        },
        {
          "id": "driveSync",
          "title": "DriveSync",
          "imageAlt": "Ilustración de un teléfono y una nube conectados por flechas de sincronización",
          "description": "Una app Flutter experimental para sincronizar carpetas Android con Google Drive, con selección de carpetas, vista previa y cargas manuales.",
          "tags": [
            "Flutter",
            "Android",
            "Google Drive API",
            "SQLite"
          ]
        }
      ],
      "github": "Explora mis repositorios en GitHub"
    }
  }
} as const satisfies Record<Locale, ProjectsContent>;
