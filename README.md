# AGrored 🌱

La primera plataforma chilena que conecta productores agrícolas con compradores. Directo. Sin intermediarios.

## Stack tecnológico

- **Frontend:** Next.js 15 (App Router) + Tailwind CSS 4
- **Backend:** Supabase (Auth, PostgreSQL, Storage)
- **Deploy:** Vercel
- **Dominio:** DreamHost → Vercel DNS

## Requisitos previos

- Node.js 18+
- npm
- Cuenta en Supabase (ya configurada)

## Instalación

```bash
cd agrored
npm install
```

## Variables de entorno

Crea un archivo `.env.local` con:

```
NEXT_PUBLIC_SUPABASE_URL=https://iqjawppjghbdelebtbjc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aquí
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Producción

```bash
npm run build
npm start
```

## Estructura del proyecto

```
agrored/
├── src/
│   ├── app/                    # Rutas (App Router)
│   │   ├── page.tsx            # Landing page
│   │   ├── auth/               # Login, registro, callback
│   │   ├── ofertas/            # Listado y creación de ofertas
│   │   ├── necesidades/        # Listado y creación de necesidades
│   │   ├── panel/              # Dashboard del usuario
│   │   ├── como-funciona/      # Página informativa
│   │   └── contacto/           # Formulario de contacto
│   ├── components/             # Componentes reutilizables
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── IndiceConfiabilidad.tsx
│   │   └── LogoutButton.tsx
│   ├── lib/supabase/           # Cliente Supabase (browser, server, middleware)
│   └── types/                  # Tipos TypeScript
├── docs/                       # Documentación de negocio
│   ├── pitch-deck.md
│   ├── plan-negocios.md
│   ├── captacion-usuarios.md
│   └── roadmap.md
└── database/
    └── schema.sql              # Referencia del esquema (ya aplicado en Supabase)
```

## Deploy en Vercel

1. Conecta el repo a Vercel
2. Configura las variables de entorno
3. Deploy automático en cada push

## Apuntar dominio DreamHost a Vercel

1. En Vercel: Settings → Domains → Agrega tu dominio
2. En DreamHost: DNS → Cambia los nameservers a los de Vercel, o agrega un CNAME apuntando a `cname.vercel-dns.com`
