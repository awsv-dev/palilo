# AGENTS.md — Arquitectura, Módulos y Continuidad del Proyecto

Este archivo es el núcleo operativo y la guía de contexto estricta para cualquier agente de IA o desarrollador que opere en **Palilo** (restaurante de comida halal, pakistaní e india). Lectura y acatamiento obligatorios antes de escribir o modificar código.

---

## 1. Stack Tecnológico (Definido)

| Capa        | Tecnología                          |
|-------------|-------------------------------------|
| Frontend    | Next.js 16+ (App Router)            |
| Backend     | Node.js + Express (API REST)        |
| Base de Datos | MySQL 8 (relacional) / JSON file (demo) |
| Lenguaje    | TypeScript (ambos frentes)          |
| Pagos       | WOMPI El Salvador (Enlace de Pago)  |
| Imágenes    | `multer` + `sharp` -> WebP          |
| Paquetería  | `pnpm` (prohibido `npm`)            |
| Linter      | ESLint + Prettier                   |
| Testing     | Vitest (frontend), Supertest + Vitest (backend) |
| Pre-commit  | Husky + lint-staged                 |
| Contenedor  | Docker + docker-compose (dev)       |

---

## 2. Estructura de Directorios

```
palilo.com/
├── backend/
│   ├── src/
│   │   ├── controllers/       # Lógica de cada recurso
│   │   ├── middlewares/        # auth, validation, sharp, errorHandler
│   │   ├── models/            # Consultas SQL / ORM (Knex o raw)
│   │   ├── routes/            # Definición de rutas Express
│   │   ├── validators/        # Esquemas Joi / Zod
│   │   ├── utils/             # Helpers, constantes
│   │   └── app.ts             # Entry point
│   ├── uploads/               # Imágenes locales (gitignored)
│   ├── tests/
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/               # App Router (page.tsx, layout.tsx)
│   │   ├── components/        # UI atómicos reutilizables
│   │   ├── lib/               # Clientes API, hooks, utils
│   │   ├── types/             # Tipos compartidos
│   │   └── styles/            # Tailwind / CSS Modules
│   ├── public/
│   ├── tests/
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── .env.example
├── AGENTS.md
└── README.md
```

---

## 3. Convenciones de Código

### 3.1 Base de Datos (MySQL)
- **Nombres:** `snake_case` — tablas en plural (`platillos`, `categorias`, `pedidos`).
- **Llaves primarias:** `id` (INT UNSIGNED AUTO_INCREMENT).
- **Llaves foráneas:** `{tabla}_id` (ej. `categoria_id`, `platillo_id`).
- **Timestamps:** `created_at`, `updated_at` (DATETIME).

### 3.2 API (REST)
- **URLs:** plurales y en español (`/api/platillos`, `/api/pedidos`).
- **Respuesta estándar:**
  ```json
  {
    "success": true,
    "data": { ... },
    "error": null,
    "meta": { "page": 1, "total": 42 }
  }
  ```
- **Errores:**
  ```json
  {
    "success": false,
    "data": null,
    "error": { "code": "VALIDATION_ERROR", "message": "..." }
  }
  ```
- **Códigos HTTP:** 200 (éxito), 201 (creado), 400 (bad request), 401 (no auth), 403 (forbidden), 404 (not found), 500 (server error).

### 3.3 Git
- **Ramas:** `main` (producción), `develop` (integración), `feat/{nombre}`, `fix/{nombre}`, `chore/{nombre}`.
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/) — `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`.
- Prohibido commitea secretos, `.env`, `node_modules`, `uploads/`.

### 3.4 TypeScript
- `strict: true` en `tsconfig.json`.
- Preferir `interface` sobre `type` para objetos públicos.
- Evitar `any`; usar `unknown` cuando el tipo no se conozca.

### 3.5 Frontend (Next.js)
- App Router con Server Components por defecto; `"use client"` solo cuando sea necesario (interactividad).
- CSS con Tailwind CSS + CSS Modules para componentes complejos.
- Componentes atómicos reutilizables entre landing y CMS.

---

## 4. Variables de Entorno

```
# .env.example
DB_HOST=localhost
DB_PORT=3306
DB_USER=palilo
DB_PASSWORD=secret
DB_NAME=palilo
JWT_SECRET=change_me
UPLOAD_MAX_SIZE=2097152       # 2 MB
UPLOAD_MAX_WIDTH=1200
STORAGE_PATH=./backend/uploads
WOMPI_CLIENT_ID=app_id
WOMPI_CLIENT_SECRET=api_secret
```

---

## 5. Visión General y Módulos de Negocio

**Palilo** requiere una plataforma web a medida. Consta de tres frentes (Landing, Menú interactivo y CMS de administración):

- **Menú Avanzado:** Modificadores obligatorios (picante: Suave/Medio/Picante/Vindaloo) y acompañamientos (naan, arroz).
- **Catálogo Dinámico:** Etiquetas (Vegano, 100% Halal), categorías (Entradas, Curries, Tandoori, Bebidas, Postres), switch de disponibilidad rápida en CMS.
- **Logística (Drivers):** Registro de repartidores, asignación de pedidos, zonas/tarifas, liquidación por turno.
- **Flujo de Pedidos:** Pendiente -> En Cocina -> Listo -> En Camino -> Entregado / Cancelado.
- **Roles (ACL):** Admin (total), Cocina (KDS), Driver (vista móvil simplificada).
- **CRM:** Cupones de descuento e historial de compras.
- **Personalización Visual (CMS):** Módulo de temas para modificar colores del sitio (primario, secundario, fondo, texto) y cargar imágenes del logotipo (header, footer, favicon) sin tocar código.

---

## 6. AI Guardrails (Reglas para la IA)

1. **DB First:** Revisa modelos y migraciones antes de escribir lógica. No asumas relaciones.
2. **Reutilización de UI:** Los mismos componentes atómicos del sitio público sirven para el CMS.
3. **Validación Estricta:** Rechaza peticiones de imagen que superen los límites *antes* de procesar.
4. **Modularidad:** Controladores, middlewares, validadores y rutas separados.
5. **TypeScript:** Todo el código nuevo debe estar tipado. Sin `any`.
6. **Testing:** Acompaña cada endpoint y componente con su test.

---

## 7. Comandos Esenciales

```bash
pnpm install                  # Instalar dependencias (backend o frontend)

cd backend && pnpm run dev    # Backend en desarrollo
cd frontend && pnpm run dev   # Frontend en desarrollo

pnpm run test                 # Ejecutar tests
pnpm run lint                 # ESLint + Prettier
pnpm run typecheck            # tsc --noEmit

docker-compose up -d          # Entorno completo (MySQL + backend + frontend)
```

---

## 8. Procesamiento de Imágenes (Crítico)

- **Regla de Oro:** No guardar imágenes crudas. Interceptar en memoria con `multer`, redimensionar con `sharp` (máx 1200 px de ancho) y convertir a `.webp`.
- **Límites:** Máximo 2 MB por archivo antes de procesar; máximo 3 fotos por platillo.
- Los archivos originales se descartan tras la conversión.

---

## 9. Continuidad y Estado (To-Do List)

### [ ] Fase 1: Base de Datos
- [ ] Tablas de catálogo: `categorias`, `platillos`, `platillo_imagenes`, `modificadores`, `opciones_modificador`
- [ ] Tabla de configuración: `configuracion_sitio` (colores, logos)
- [ ] Tablas de usuarios: `clientes`, `empleados`, `repartidores`
- [ ] Tablas de transacción: `pedidos`, `detalle_pedidos`, `cupones`
- [ ] Migraciones iniciales y seeds

### [ ] Fase 2: Backend Core
- [ ] Servidor Express + conexión MySQL
- [ ] Middleware `multer` + `sharp` para imágenes WebP
- [ ] CRUD de platillos, categorías, modificadores
- [ ] Autenticación JWT (admin, cocina, driver)
- [ ] Tests de integración

### [ ] Fase 3: CMS
- [ ] Panel de autenticación (Admin, Cocina, Driver)
- [ ] CRUD del menú (disponibilidad, precios, variantes, imágenes)
- [ ] Módulo de personalización visual (colores del sitio + logo header/footer/favicon)
- [ ] Vista KDS para cocina
- [ ] Módulo de drivers (asignación y liquidación)
- [ ] **Selector de roles en CMS:** Interruptor en la barra superior del CMS para cambiar entre Admin, Cocina (KDS) y Repartidor (Driver) sin cerrar sesión. Cada rol muestra su vista correspondiente.

### [x] Fase 4: Frontend Público
- [x] Landing Page SEO (horarios, info general)
- [x] Menú interactivo (selección de picante, extras, carrito)
- [x] Check-out con WOMPI (Enlace de Pago)

### [ ] Fase 5: Mantenimiento
- [ ] Cron job para comprimir y respaldar `/uploads`
- [ ] CI/CD (GitHub Actions)

---

**INSTRUCCIÓN OPERATIVA:** Al finalizar cualquier hito, marca la casilla con `[x]` en este archivo para mantener el seguimiento.
