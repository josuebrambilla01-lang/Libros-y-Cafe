# Guía de despliegue — Libros y Café MVP

## 1. Instalación local

```bash
npm install
cp .env.local.example .env.local
# Editar .env.local con los valores reales
npm run dev
```

## 2. Variables de entorno requeridas

| Variable | Descripción |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canónica del sitio, ej: `https://librosycafe.com` |
| `SUBSTACK_RSS_URL` | Feed RSS de Substack (verificar que sea público) |
| `REVALIDATE_SECRET` | Token aleatorio para la ruta `/api/revalidate` |
| `NEXT_PUBLIC_GA4_ID` | Measurement ID de Google Analytics 4 |
| `NEXT_PUBLIC_POSTHOG_KEY` | API Key de PostHog |
| `NEXT_PUBLIC_POSTHOG_HOST` | Host de PostHog (por defecto `https://app.posthog.com`) |

## 3. Despliegue en Vercel

1. Ir a [vercel.com/new](https://vercel.com/new) y conectar el repositorio de GitHub.
2. Vercel detecta automáticamente Next.js — sin configuración extra.
3. Añadir las variables de entorno en **Settings → Environment Variables**.
4. Hacer deploy.

## 4. Dominio propio

1. En Vercel → **Settings → Domains** → añadir tu dominio.
2. En tu DNS (Cloudflare recomendado): apuntar un registro `A` o `CNAME` a Vercel según las instrucciones que aparecen.
3. Actualizar `NEXT_PUBLIC_SITE_URL` con el dominio real.

## 5. Tareas manuales post-deploy (operativas, no de código)

### 5a. Configurar canonical en Substack
En cada post de Substack existente:
1. Editar el post → Opciones avanzadas.
2. Buscar "Canonical URL" o "URL canónica".
3. Pegar la URL equivalente en la web: `https://librosycafe.com/lecturas/[slug]`.

Para posts nuevos, hacer esto antes de publicar.

### 5b. Revalidación automática (opcional)
Desde Substack no hay un webhook oficial estable, pero puedes:
- Añadir un recordatorio para llamar manualmente a: `POST https://tu-sitio.com/api/revalidate?secret=TU_TOKEN`
- O confiar en la revalidación ISR automática cada 30 min.

### 5c. Google Search Console
1. Verificar el dominio en [search.google.com/search-console](https://search.google.com/search-console).
2. Enviar el sitemap: `https://librosycafe.com/sitemap.xml`.

## 6. Verificación post-deploy

- [ ] Home carga artículos del RSS de Substack
- [ ] `/lecturas` muestra el archivo paginado
- [ ] `/lecturas/[slug]` muestra un artículo con lectura premium
- [ ] Modo oscuro funciona y persiste
- [ ] Barra de progreso de lectura se mueve
- [ ] Selección de texto muestra tooltip para compartir
- [ ] `/buscar` devuelve resultados relevantes
- [ ] `/suscribirse` envía el email a Substack
- [ ] `/feed.xml` devuelve RSS válido
- [ ] `/sitemap.xml` lista todas las URLs
- [ ] `/robots.txt` es correcto
- [ ] Schema.org `BlogPosting` aparece en artículos (verificar con Rich Results Test)
- [ ] Core Web Vitals en PageSpeed Insights: LCP < 2.5s, CLS < 0.1
