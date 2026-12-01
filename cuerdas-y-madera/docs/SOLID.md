# Aplicación de SOLID

## S — Single Responsibility
ProductService orquesta los casos de uso del catálogo. InMemoryProductRepository encapsula el acceso a los datos de demostración. Product define el modelo del dominio.

## O — Open/Closed
ProductService trabaja contra ProductRepository. Un adaptador PostgreSQL puede agregarse como nueva implementación del contrato, sin reescribir el servicio.

## L — Liskov Substitution
Cualquier clase que implemente ProductRepository debe poder reemplazar InMemoryProductRepository y respetar las postcondiciones de findAll y findById (lista de productos y producto o null).

## I — Interface Segregation
ProductRepository es deliberadamente pequeño: solo findAll y findById. No fuerza a los consumidores de catálogo a depender de operaciones administrativas o de pagos.

## D — Dependency Inversion
ProductService recibe ProductRepository por constructor. El servicio depende de una abstracción del dominio, no de la clase concreta de almacenamiento.

## Evidencia y límites
- Contrato: src/domain/product.ts
- Servicio: src/application/product-service.ts
- Adaptador: src/infrastructure/in-memory-product-repository.ts
- Composición API: src/app/api/products/route.ts

La composición actual elige el adaptador en memoria. La interfaz de administración es demostrativa y no persiste cambios. Para ampliar el alcance se recomienda introducir un puerto de escritura, casos de uso de administración y un adaptador persistente, manteniendo interfaces segregadas.
