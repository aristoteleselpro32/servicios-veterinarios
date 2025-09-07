# Despliegue en Railway

Este proyecto fue adaptado para desplegarse en Railway usando Docker.

## Requisitos
- Node.js 18+ localmente (opcional)
- Cuenta en Railway

## Pasos rápidos
1. Crea un nuevo proyecto en Railway y elige **Deploy from GitHub** o **Upload**.
2. Si usas GitHub, sube el contenido de esta carpeta al repo.
3. Railway detectará el `Dockerfile` y construirá la imagen.
4. Configura variables de entorno necesarias en **Variables** (por ejemplo: `DATABASE_URL`, `JWT_SECRET`, etc.).
5. Railway asigna el puerto en `PORT`. El servidor debe leer `process.env.PORT`.
6. Abre **Deployments** → **View Logs** para verificar que el servicio arrancó.
7. Usa **Networking** para asignar un dominio si necesitas acceso público.

## Scripts útiles
- `npm start`: levanta el servidor (apunta al entry definido en package.json).
- `npm run build`: compila TypeScript si aplica.

> Nota: Este `Dockerfile` usa `npm ci` con fallback a `npm install` si no hay lockfile generado con npm.
