# Moshikas Diversas Web

Sitio institucional construido con Astro + Tailwind + Decap CMS, en espanol, desplegable en Vercel.

## Stack

- Astro
- Tailwind CSS
- Decap CMS (Git-based)
- Adapter de Vercel para Astro

## Ejecutar en local

```bash
npm install
npm run dev
```

## Estructura

- `src/pages/`: rutas del sitio
- `src/layouts/` y `src/components/`: UI reutilizable
- `content/pages/`: contenido editable de paginas
- `content/eventos/`: contenido editable de eventos
- `content/social/`: enlaces de Instagram para la galeria
- `public/admin/`: panel Decap CMS

## Integracion con Instagram

La portada incluye una galeria de posts/reels embebidos de Instagram.

- Edita `content/social/instagram.md` y coloca URLs publicas de posts o reels.
- Tambien puedes hacerlo desde `/admin` en la coleccion `Social > Instagram`.
- Formatos validos:
  - `https://www.instagram.com/p/.../`
  - `https://www.instagram.com/reel/.../`

## Fondos de pantalla impactantes (estilo editorial)

El home ahora soporta fondos visuales grandes para parecerse al look and feel de referencia.

- Archivo editable: `content/social/fondos.md`
- Puedes usar:
  - rutas locales, por ejemplo `/uploads/fondo-1.jpg`
  - URLs directas de imagen (`.jpg`, `.png`, `.webp`)
- Recomendado:
  1. Descargar tus fotos mas potentes del IG.
  2. Subirlas a `public/uploads/`.
  3. Referenciarlas en `content/social/fondos.md`.

Nota: Instagram no siempre permite usar la URL de la publicacion como imagen de fondo directa; por eso se usan archivos de imagen o URLs directas.

## Configurar Decap CMS para produccion

Editar `public/admin/config.yml` y reemplazar:

- `repo: REEMPLAZAR_CON_OWNER/REEMPLAZAR_CON_REPO`

Para login en `/admin` con backend GitHub, necesitas un endpoint de OAuth para Decap.
Opciones de bajo costo:

1. `staticcms-auth` en un servicio gratuito (Render/Railway/Fly).
2. Netlify solamente como servicio de autenticacion (si decides usarlo).

Luego agregar en `config.yml`:

```yml
backend:
  name: github
  repo: tu-owner/tu-repo
  branch: main
  base_url: https://tu-servicio-auth.example.com
  auth_endpoint: auth
```

## Formulario de contacto

El endpoint `POST /api/contact` ya esta implementado.

- Si defines `CONTACT_WEBHOOK_URL`, reenviara el mensaje a ese webhook.
- Si no defines webhook, devuelve respuesta exitosa para flujo basico.

## Despliegue en Vercel

1. Subir repo a GitHub.
2. Importar proyecto en Vercel.
3. Framework detectado: Astro.
4. Build command: `npm run build`.
5. Output lo maneja automaticamente el adapter de Vercel.
6. (Opcional) Configurar variable `CONTACT_WEBHOOK_URL`.

## Recomendaciones siguientes

- Conectar donaciones a canales reales (Yape/Plin/cuenta bancaria/pasarela).
- Configurar analytics privacypreserving (Plausible/Umami).
- Definir identidad visual final (tipografias, paleta, logo y fotos propias).
