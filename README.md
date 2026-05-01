# URBANIA CAPITAL S.A.

Demo SaaS premium para estructuracion, financiamiento y gestion de desarrollos inmobiliarios con capital privado, preventa y participaciones digitales internas.

## Como correr

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Deploy en Netlify

El proyecto incluye `netlify.toml` con el plugin oficial de Next.js para funciones serverless.

```bash
npm run build
```

En Netlify:

- Build command: `npm run build`
- Publish directory: `.next`
- Plugin: `@netlify/plugin-nextjs`
- Environment variable: `DATABASE_URL`
- El build ejecuta `prisma generate` y aplica `prisma db push` automaticamente si `DATABASE_URL` existe.

Para Prisma Postgres, copia el connection string de Prisma y agregalo en Netlify:

`Site configuration -> Environment variables -> Add a variable -> DATABASE_URL`

Localmente, crea `.env.local`:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/postgres?sslmode=require"
```

Luego inicializa la base:

```bash
npm run db:push
npm run db:seed
```

En Netlify no subas `.env.local`; configura la variable desde el panel. Si el registro queda cargando, revisa que el deploy mas reciente haya corrido despues de agregar `DATABASE_URL`.

## Scripts

```bash
npm run dev
npm run build
npm run start
```

## Estructura

- `app/`: rutas App Router.
- `components/`: shell, cards, tabs, graficos y componentes reutilizables.
- `components/ui/`: primitives estilo shadcn/ui.
- `lib/mock-data.ts`: proyectos, wallet, marketplace y unidades mock.
- `lib/utils.ts`: helpers de formato y clases.

## Rutas

- `/`: landing institucional.
- `/registro`: registro de integrantes y creacion de expediente.
- `/login`: acceso privado demo.
- `/simulador`: wizard de evaluacion preliminar.
- `/proyectos`: oportunidades privadas.
- `/proyectos/[id]`: detalle, finanzas, avance, documentos y marketplace.
- `/dashboard`: portafolio del inversor.
- `/wallet`: participaciones digitales internas.
- `/marketplace`: tablon de ofertas privadas.
- `/participantes`: alta y validacion operativa de participantes.
- `/propietario`: portal para propietario.
- `/compradores`: unidades en preventa.
- `/admin`: panel administrador para gestionar operacion, identidad, documentos y modulos internos.

## Backend / logica de negocio

La demo expone API routes compatibles con Netlify:

- `GET /api/health`: healthcheck para Netlify y monitoreo.
- `GET /api/admin/summary`: resumen operativo para panel administrador.
- `GET /api/projects`: pipeline de proyectos con filtros `district` y `status`.
- `GET /api/projects/[id]`: detalle enriquecido del proyecto.
- `PATCH /api/projects/[id]`: actualiza estado, capital, ROI y valor de referencia.
- `GET /api/dashboard`: resumen del inversor.
- `GET /api/wallet`: participaciones, valor actual e historial.
- `GET /api/marketplace/offers`: ofertas internas, opcional `projectId`.
- `PATCH /api/marketplace/offers/[id]`: actualiza cantidad, precio y spread.
- `GET /api/participants`: lista participantes mock con readiness operativo.
- `POST /api/participants`: crea participante y aplica reglas de validacion.
- `PATCH /api/participants/[id]`: actualiza estado compliance, ticket y notas.
- `POST /api/auth/register`: crea usuario demo, participante y siguiente paso de onboarding.
- `POST /api/auth/login`: valida credenciales demo y devuelve sesion local.
- `POST /api/simulations`: calcula potencial inmobiliario con supuestos por distrito.
- `POST /api/marketplace/orders`: evalua elegibilidad y precio de una orden privada.
- `GET /api/buyers/units`: unidades de preventa, opcional `status`.
- `PATCH /api/buyers/units/[id]`: actualiza estado, area y precio de unidad.
- `GET /api/owners/portfolio`: vista del propietario aportante.
- `GET /api/onboarding?role=investor`: checklist documental por rol.

La logica vive en `lib/domain/` para poder migrarla luego a una base real, colas de aprobacion y servicios externos.

Todas las respuestas del backend usan un contrato uniforme:

```json
{
  "data": {},
  "meta": {
    "requestId": "req_xxxxxxxx",
    "generatedAt": "2026-05-01T00:00:00.000Z",
    "environment": "demo"
  }
}
```

Los errores devuelven:

```json
{
  "error": {
    "message": "Mensaje del error",
    "details": []
  },
  "meta": {}
}
```

### Arquitectura backend

- `lib/server/api-response.ts`: helpers de respuestas API uniformes.
- `lib/server/db.ts`: Prisma Client compartido para Next.js/Netlify.
- `lib/server/repositories.ts`: repositorios Prisma con fallback mock si no existe `DATABASE_URL`.
- `lib/domain/`: reglas de negocio por dominio.
- `app/api/**/route.ts`: funciones serverless Next.js para Netlify.
- `prisma/schema.prisma`: modelos Postgres de participantes, proyectos, marketplace, wallet, unidades y simulaciones.
- `prisma/seed.js`: datos iniciales de demo para Prisma Postgres.

### Identidad corporativa

- `components/brand/urbania-logo.tsx`: isotipo y wordmark construido para UI.
- `public/brand/urbania-identity-board.png`: referencia visual de marca.
- La paleta principal usa azul profundo `#021120 / #071B2D` y dorado `#E6AA35`.

### Nota Netlify

Netlify Functions son stateless. Esta version usa Prisma Postgres cuando `DATABASE_URL` existe y fallback mock cuando no existe. Para produccion, mover sesiones a cookies httpOnly, guardar usuarios con hashing real de contrasenas y agregar KYC/KYB persistente.

Credenciales demo:

- Admin: `admin@urbania.capital` / `UrbaniaAdmin123`
- `inversor@demo.pe` / `Urbania123`
- `propietario@demo.pe` / `Urbania123`

La sesion demo se guarda en `localStorage` como `urbania_session`. Para produccion debe reemplazarse por autenticacion real con sesiones httpOnly, base de datos, hashing de contrasenas y verificacion KYC/KYB.

## Avisos legales de demo

Las cifras son estimadas. La inversion inmobiliaria privada implica riesgo. La liquidez no esta garantizada. Las participaciones digitales internas son registros privados operativos y no representan instrumentos crypto ni blockchain.

## Proximos pasos

- Conectar autenticacion y perfiles KYC/KYB.
- Modelar documentos legales por proyecto.
- Agregar workflow de aprobacion de operaciones del mercado privado.
- Integrar CRM para propietarios, inversores y compradores.
- Incorporar backend, auditoria y permisos por rol.
