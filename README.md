# App DentPlus

## Descripcion del proyecto

Aplicacion web MVC para gestion para la Empresa DentPlus con autenticacion de usuarios.
Cada usuario puede crear, listar, editar y eliminar solo sus propios afiliados.
La persistencia se maneja con Prisma sobre PostgreSQL y las vistas con Handlebars.

## Tecnologias usadas

- Node.js 22+
- TypeScript
- Express
- Express Handlebars
- Prisma ORM
- PostgreSQL
- Zod
- bcryptjs
- express-session
- Docker y Docker Compose

## Como levantar el proyecto local

1. Instalar dependencias.
2. Crear el archivo `.env` a partir de `.env.example`.
3. Verificar que PostgreSQL local este disponible y que exista la base `app_db`.
4. Generar cliente Prisma y sincronizar esquema.
5. Ejecutar seed.
6. Levantar servidor en modo desarrollo.

```powershell
yarn install
cp .env.example .env
npx prisma generate
npx prisma db push
npm run seed
npm run dev
```

App local: `http://localhost:3000`

## Como levantar el proyecto con Docker

1. Construir y levantar servicios.
2. Verificar logs si es necesario.
3. Abrir la app en navegador.

```powershell
docker compose up -d --build
```

App Docker: `http://localhost:3000`
