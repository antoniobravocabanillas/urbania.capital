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

## Backend / logica de negocio

La demo expone API routes compatibles con Netlify:

- `GET /api/participants`: lista participantes mock con readiness operativo.
- `POST /api/participants`: crea participante y aplica reglas de validacion.
- `POST /api/auth/register`: crea usuario demo, participante y siguiente paso de onboarding.
- `POST /api/auth/login`: valida credenciales demo y devuelve sesion local.
- `POST /api/simulations`: calcula potencial inmobiliario con supuestos por distrito.
- `POST /api/marketplace/orders`: evalua elegibilidad y precio de una orden privada.

La logica vive en `lib/domain/` para poder migrarla luego a una base real, colas de aprobacion y servicios externos.

Credenciales demo:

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
