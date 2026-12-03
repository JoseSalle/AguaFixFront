# AguaFix Front

Página web (Vite + React) para que los ciudadanos reporten fugas de agua. Consume la API de
AguaFix publicada con el dominio de No-IP.

## Integrantes

- José Alberto Vargas Chavez
- César Alberto Cázares Chaván

## Funciones
- Registro e inicio de sesión.
- Crear un reporte con foto (se envía como `multipart/form-data` en el campo `photo`; la API la
  sube a S3 y manda el correo a mantenimiento).
- Lista de reportes con su foto (`photoUrl`) y lista de usuarios.

## Uso

```bash
cp .env.example .env     # VITE_API_URL=http://<hostname-noip>
npm install
npm run dev              # http://localhost:5173
```

`VITE_API_URL` debe apuntar al dominio de No-IP, nunca a localhost. La API es `http`, así que el
front se corre en local o en un sitio `http` (un sitio `https` bloquearía las peticiones).

Para generar la versión estática: `npm run build` (queda en `dist/`).
