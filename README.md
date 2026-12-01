# Archivo Galáctico

[![Desplegado en Vercel](https://img.shields.io/badge/Vercel-desplegado-0e090c?logo=vercel&logoColor=white)](https://pruebafront-arquib.vercel.app)
[![CI](https://github.com/JuanNC15/PruebaFront_Arquib/actions/workflows/ci.yml/badge.svg)](https://github.com/JuanNC15/PruebaFront_Arquib/actions/workflows/ci.yml)

Sitio para fans de Star Wars hecho con React y Next.js. Lista los personajes de la API pública de SWAPI GraphQL y, al abrir uno, muestra las películas en las que aparece, quién dirigió cada una y los planetas que salen en ellas.

### Ver el sitio: https://pruebafront-arquib.vercel.app

| | Enlace |
|---|---|
| Sitio desplegado (Vercel) | https://pruebafront-arquib.vercel.app |
| Entrada directa a un personaje | https://pruebafront-arquib.vercel.app/characters/cGVvcGxlOjE= |
| Repositorio | https://github.com/JuanNC15/PruebaFront_Arquib |
| API GraphQL | https://swapi-graphql.netlify.app/graphql |

---

## Qué tiene

- **Listado** de los 82 personajes en tarjetas, con scroll infinito y un botón de "Cargar más" para quien navega con teclado.
- **Detalle en modal** con películas, director de cada una y planetas como chips. También hay un resumen con todos los planetas sin repetir.
- **URL sincronizada:** al abrir un personaje la URL pasa a `/characters/cGVvcGxlOjE=`; al cerrar el modal vuelve a `/`.
- **Entrada directa:** si se abre `/characters/<id>` directamente, la página carga con el modal abierto y el detalle completo. El detalle se consulta en el servidor y la página trae título y descripción del personaje en los metadatos (útil al compartir el enlace).
- **Estados de UI:** skeletons mientras carga, error con botón de reintentar (en el listado, en "cargar más", en la búsqueda y en el detalle) y estado vacío.
- **Buscador por nombre** con debounce, que ignora tildes, mayúsculas y guiones (`obi wan` encuentra a `Obi-Wan Kenobi`).
- **Accesibilidad:** navegación completa con teclado, foco atrapado dentro del modal y devuelto a la tarjeta al cerrar, enlace para saltar al contenido, textos para lectores de pantalla y contraste revisado (el botón amarillo lleva texto oscuro).
- **Tipos generados** desde el schema con GraphQL Code Generator. No hay `any` en los datos del API (hay una regla de ESLint que lo prohíbe).
- **Tests** de componentes con React Testing Library y Vitest.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 |
| Lenguaje | TypeScript (modo `strict`) |
| Datos | Apollo Client 4 + `@apollo/client-integration-nextjs` |
| Tipos | GraphQL Code Generator (`client-preset`) |
| UI | Ant Design 6 con tema oscuro propio + CSS Modules |
| Tests | Vitest + React Testing Library + jsdom |

## Cómo correrlo

Requisitos: Node.js 20.9 o superior y npm.

```bash
git clone https://github.com/JuanNC15/PruebaFront_Arquib.git
cd PruebaFront_Arquib
npm install
npm run dev
```

Abrir http://localhost:3000.

### Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Sirve el build de producción |
| `npm test` | Corre los tests una vez |
| `npm run test:watch` | Tests en modo watch |
| `npm run lint` | ESLint |
| `npm run typecheck` | Revisión de tipos con `tsc` |
| `npm run codegen` | Regenera los tipos desde el schema de la API |

### Variables de entorno

No hace falta ninguna para correrlo. Hay una opcional por si se quiere apuntar a otro endpoint:

| Variable | Default | Uso |
|---|---|---|
| `NEXT_PUBLIC_GRAPHQL_URL` | `https://swapi-graphql.netlify.app/graphql` | Endpoint GraphQL que usan el cliente, el servidor y el codegen |

Hay un `.env.example` de referencia.

## Estructura

```
src/
├── app/
│   ├── layout.tsx                 # html, fuentes, providers, header y footer
│   ├── providers.tsx              # Apollo + tema de Ant Design (client)
│   └── (explorer)/
│       ├── layout.tsx             # el listado, queda montado siempre
│       ├── page.tsx               # "/" (no agrega nada, el listado está en el layout)
│       └── characters/[id]/
│           ├── layout.tsx         # el modal
│           ├── page.tsx           # detalle en el servidor + generateMetadata
│           ├── loading.tsx        # skeleton dentro del modal
│           ├── error.tsx          # error con reintentar
│           └── not-found.tsx      # id que no existe
├── components/
│   ├── characters/                # tarjeta, grilla, listado paginado, buscador
│   ├── character-detail/          # modal y vista de detalle
│   ├── layout/                    # header y footer
│   └── ui/                        # estados reutilizables (error / vacío)
├── graphql/                       # queries y fragments
├── gql/                           # generado por codegen, no se edita a mano
├── hooks/                         # useDebouncedValue, useInfiniteScroll, useFilmsIndex
├── lib/
│   ├── apollo/                    # clientes de Apollo (browser y servidor) y caché
│   └── characters/                # formato, armado del detalle, búsqueda, rutas
├── theme/                         # tokens del tema de Ant Design
└── test/                          # setup de Vitest y fixtures
```

## Decisiones técnicas

### El listado vive en un layout y el detalle en una ruta hija

`(explorer)/layout.tsx` renderiza el listado y `characters/[id]` se monta encima como modal. Como en Next los layouts no se desmontan al navegar entre sus hijos, al abrir y cerrar un personaje **no se pierden** el scroll, las páginas ya cargadas ni lo escrito en el buscador.

Lo consideré frente a dos alternativas:

- **Query param (`/?character=...`)**: más simple, pero el detalle no tendría su propio `loading`, `error`, `not-found` ni `generateMetadata`.
- **Intercepting routes**: es la solución "oficial" para modales, pero agrega bastante complejidad (slots paralelos, `default.tsx`, comportamiento distinto al refrescar), y al final quería que la entrada directa también mostrara el listado detrás.

El modal (`CharacterModalShell`) está en el layout de `[id]`, así que no se desmonta entre el skeleton, el detalle y el error. Por eso la animación se ve una sola vez. Al cerrar, espera que termine la animación (`afterClose`) y hace `router.push('/')`.

### Detalle en el servidor y listado en el cliente

- El **detalle** se consulta en un Server Component con `registerApolloClient`. Así la URL compartida llega con título y descripción en los metadatos, y no hay una petición extra desde el navegador. `generateMetadata` y la página comparten el mismo cliente por request, por lo que la API se consulta una sola vez. Las respuestas se cachean una hora (`revalidate`), porque la data de SWAPI prácticamente no cambia.
- El **listado** usa `useQuery` en el cliente porque necesita paginación, scroll infinito y búsqueda, cosas que se manejan mejor con el caché de Apollo.

El modal de Ant Design se pinta con un portal que solo existe en el navegador, así que la ficha se ve apenas hidrata React. Los datos ya vienen en la respuesta del servidor, no hay que esperar otra petición.

### Paginación con el caché de Apollo

`allPeople` tiene una `typePolicy` (`src/lib/apollo/typePolicies.ts`) que concatena las páginas cuando llega un cursor `after`. También separa en el caché la versión paginada de la versión completa que usa el buscador, para que una no pise a la otra.

### Búsqueda

La API no permite filtrar `allPeople` por nombre. Como son solo 82 personajes, el buscador trae la lista completa una vez (queda en el caché de Apollo) y filtra en el cliente. El input usa un debounce de 350 ms.

### La API devuelve datos incompletos (importante)

Mientras hacía la prueba, el endpoint `swapi-graphql.netlify.app` devolvía solo `id` y `name` de cada personaje. Todos los demás campos (`gender`, `birthYear`, `homeworld`, `species`) llegan en `null`, y `person.filmConnection` llega vacío. Las películas sí vienen completas, con director, planetas y reparto (`film.characterConnection`).

Para no mostrar un detalle vacío:

1. La query del detalle pide `person` y también `allFilms` con su reparto, en una sola petición.
2. `toCharacterDetail` (`src/lib/characters/detail.ts`) usa `person.filmConnection` si viene con datos y, si no, toma de `allFilms` las películas donde aparece el personaje. Si la API se arregla, se usa automáticamente la relación directa.
3. Para las tarjetas hay una query liviana (`GetFilmsIndex`) que arma un mapa personaje → películas y muestra en qué episodios aparece cada uno.
4. Los datos biográficos se muestran solo si existen; si no hay ninguno, se muestra un aviso en lugar de una grilla llena de "Sin datos".

El dominio alternativo que sugiere el enunciado (`swapi.loquenecesito.co`) no resolvía DNS, así que no se pudo usar.

Un id que no existe responde con un error de GraphQL y `person: null`. Eso se trata como 404 (`not-found.tsx`). Los errores de red o del servidor van a `error.tsx`, que tiene botón de reintentar.

### Tipado

Los tipos salen del schema real con `client-preset` de GraphQL Code Generator (`src/gql`, se versiona para que el build no dependa de que la API esté arriba). Las queries usan `graphql()` y devuelven `TypedDocumentNode`, así `useQuery` y `query` infieren los tipos de `data` y `variables` sin anotaciones manuales. Para pintar el detalle, la respuesta se pasa a un modelo propio (`CharacterDetail`) sin nulos anidados, lo que simplifica los componentes.

### UI

Ant Design con `darkAlgorithm` y la paleta del póster de la Edición Especial de 1997:

| Color | Hex | Uso |
|---|---|---|
| Fire Brick | `#B13214` | Insignias de episodio (con texto blanco), degradados de las tarjetas |
| Peru | `#D7935E` | Acción principal ("Ver detalle"), marca, foco y acentos |
| Dark Slate Blue | `#5B54A0` | Resplandor del fondo, chips de episodios y planetas |
| Black | `#0E090C` | Fondo y texto sobre el botón principal |
| Sienna | `#6E3430` | Bordes, aro del avatar y resumen de planetas |

Revisé el contraste de cada combinación. Peru sobre el negro da 7.7:1 y el texto blanco sobre Fire Brick da 6.3:1. Fire Brick, Sienna y Dark Slate Blue no llegan a 4.5:1 como color de texto sobre el negro, así que solo se usan como fondo, borde o decoración. Para los errores uso una versión más clara del Fire Brick (`#E8664A`).

Los colores están definidos una sola vez: en `src/theme/theme.ts` para Ant Design y como variables CSS con roles (`--color-primary`, `--color-surface`, etc.) en `globals.css` para los CSS Modules.

Las tarjetas tienen una franja superior tipo póster, con un degradado de la paleta y estrellas hechas con CSS. Hay tres variantes de degradado; cada personaje recibe siempre la misma porque se calcula a partir de su id, así el servidor y el navegador pintan lo mismo. La acción principal es la única que usa el color Peru de fondo; las secundarias (copiar enlace, cargar más) usan botones neutros. Cada tarjeta usa un "stretched link": toda la tarjeta es clickeable, pero hay un único elemento enfocable.

## Tests

```bash
npm test
```

- `CharacterCard`: nombre, enlace a la URL correcta, traducción de datos y episodios.
- `CharacterDetailView`: películas ordenadas por episodio, directores, planetas como chips y estados sin datos.
- `PaginatedCharacters`: integración con `MockedProvider` de Apollo (carga → datos, error → reintentar, vacío).
- `ErrorState`: el botón de reintentar.
- Lógica pura: armado del detalle (incluido el caso de `filmConnection` vacío), filtro de búsqueda y `useDebouncedValue`.

Hay un workflow de GitHub Actions (`.github/workflows/ci.yml`) que corre lint, tipos, tests y build en cada pull request.

## Flujo de git

Trabajé con una rama por funcionalidad y commits con [Conventional Commits](https://www.conventionalcommits.org/):

1. `chore/setup-proyecto`: Next.js, TypeScript y ESLint
2. `feat/ui-tema-antd`: Ant Design, tema, header y footer
3. `feat/apollo-graphql`: Apollo, queries y codegen
4. `feat/listado-personajes`: listado, paginación y estados
5. `feat/detalle-personaje`: modal, ruta, SSR y metadatos
6. `feat/buscador`: búsqueda con debounce
7. `test/componentes`: Vitest, RTL y CI
8. `docs/readme`: este archivo
9. `feat/paleta-poster`: paleta del póster de 1997 y tarjetas más grandes
10. `docs/enlace-vercel`: enlace al sitio y badges al inicio del README
11. `docs/credito-ia`: crédito a la herramienta de IA usada

Cada rama sale de la anterior y entra a `main` con su Pull Request, en ese orden.

## Uso de IA

El enunciado permite usar herramientas de IA, así que trabajé con **[Claude](https://claude.com/claude-code)** (Claude Code, de Anthropic) como asistente durante el desarrollo. Por eso Claude aparece como colaborador del repositorio.

Lo usé para:

- Revisar la API y detectar que `person.filmConnection` y los datos biográficos venían vacíos.
- Armar la estructura inicial de componentes, hooks y queries.
- Escribir los tests y revisar el contraste de la paleta de colores.
- Probar los flujos en el navegador: abrir y cerrar el modal, entrada directa, búsqueda y móvil.

Revisé las decisiones técnicas de este README y puedo explicarlas y modificarlas en la entrevista.

## Despliegue

Está desplegado en Vercel (plan Hobby) en https://pruebafront-arquib.vercel.app.

- El proyecto de Vercel está conectado a este repositorio: cada push a `main` despliega a producción y cada Pull Request genera un deploy de preview.
- No necesita variables de entorno. Vercel detecta Next.js solo y no hay `vercel.json`.

Para desplegarlo en otra cuenta:

1. Importar el repositorio en https://vercel.com/new.
2. Dejar la configuración que detecta para Next.js.
3. Deploy.

También se puede desplegar desde la terminal con la CLI:

```bash
npx vercel link     # asocia la carpeta a un proyecto de Vercel
npx vercel --prod   # despliega a producción
```

## Qué mejoraría con más tiempo

- **Tests end to end** con Playwright para el flujo completo: abrir modal, que cambie la URL, cerrar con Esc, entrar directo a un personaje.
- **Guardar la búsqueda en la URL** (`?q=`) para poder compartir resultados.
- **Prefetch del detalle** al pasar el mouse o enfocar la tarjeta, para que el modal abra sin skeleton.
- **Una ficha estática para la entrada directa** que se vea antes de hidratar, ya que el portal del modal de Ant Design no se renderiza en el servidor.
- **Imágenes de los personajes** desde alguna fuente con licencia abierta, en lugar de las iniciales.
- **Monitoreo de errores** (Sentry o similar) en `error.tsx`, que hoy solo hace `console.error`.
- Si la API vuelve a mandar los datos biográficos, agregar **filtros** por género o especie.
