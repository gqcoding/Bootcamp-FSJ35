# Cuerdas & Madera — FSJ35

Plataforma web demostrativa para una tienda de instrumentos musicales. Construida con Next.js 15, React 19 y TypeScript.

## Funcionalidades
- Landing page responsive.
- Catálogo con búsqueda y filtros por categoría/sucursal.
- Modal de detalle de producto y consulta por WhatsApp.
- Sucursales con enlaces a Google Maps.
- Panel administrativo demostrativo para retirar productos de la vista.
- API de lectura: GET /api/products.

## Requisitos
- Node.js 20.9+
- npm

## Integración continua

El workflow de GitHub Actions valida TypeScript, pruebas unitarias, ESLint y build de producción en cada actualización de esta carpeta o Pull Request.

## Instalación
```bash
cd cuerdas-y-madera
npm install
npm run dev
```
Abrir http://localhost:3000.

## Validación
```bash
npm test
npm run typecheck
npm run lint
npm run build
```

## Arquitectura y SOLID
- **SRP:** ProductService aplica reglas de aplicación; InMemoryProductRepository administra el acceso a datos; la página React se ocupa de presentación e interacción.
- **OCP:** ProductService depende de ProductRepository; se pueden incorporar adaptadores alternativos sin modificar las reglas del servicio.
- **LSP:** cualquier repositorio que respete ProductRepository puede sustituir al adaptador en memoria.
- **ISP:** ProductRepository expone solo operaciones de lectura de productos, sin obligar a implementar capacidades no relacionadas.
- **DIP:** ProductService recibe la abstracción ProductRepository por constructor. La composición selecciona el adaptador concreto.

## Estructura
```text
src/
  app/
    api/products/route.ts
    globals.css
    layout.tsx
    page.tsx
  application/product-service.ts
  domain/product.ts
  infrastructure/in-memory-product-repository.ts
```

## Limitaciones conocidas
- Los productos del catálogo y el repositorio son datos de demostración.
- El repositorio es en memoria; no existe persistencia tras reiniciar el servidor.
- El panel administrativo opera sobre estado local de la página, no modifica el backend ni está protegido por autenticación.
- Las sucursales, direcciones, precios, imágenes y horarios son ejemplos y deben validarse antes de publicar.
- La API es de solo lectura.

## Refactorización y evidencia
El proyecto se construyó en módulos separados desde su línea inicial, de modo que los principios se demuestran en el diseño del código. No se debe presentar como refactorización de una aplicación heredada real. Para una evidencia de refactorización honesta, comparar la primera versión funcional (interfaz y catálogo) con la separación posterior de dominio, aplicación e infraestructura mediante los commits de esta rama.

## Git workflow
Rama de trabajo: `feat/cuerdas-y-madera`
Convención: Conventional Commits (`feat:`, `refactor:`, `test:`, `docs:`, `style:`).
Pull Request sugerido: comparar esta rama contra `main`, revisar el checklist, ejecutar pruebas y luego integrar.

## Próximos pasos para producción
Añadir persistencia (PostgreSQL), autenticación y roles, endpoints administrativos validados en servidor, pruebas de integración/e2e, logging y despliegue seguro.
