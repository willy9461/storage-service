# Storage Service

Microservicio de gestión de archivos. Permite subir, obtener, consultar información y eliminar archivos.

## Arquitectura
```
API Gateway :3000
      └── Storage Service :3004
                └── Volumen Docker (persistencia)
```

## Funcionalidades

- Upload de imágenes (JPEG, PNG, WebP) y PDFs
- Nombre UUID para cada archivo — evita colisiones y ataques de path traversal
- Validación de tipo MIME y tamaño máximo configurable
- Persistencia en volumen Docker — los archivos sobreviven reinicios
- Archivos servidos directamente por el servicio

## Requisitos

- Docker y Docker Compose

## Levantar el servicio
```bash
git clone https://github.com/willy9461/storage-service.git
cd storage-service
cp .env.example .env
docker compose up --build
```

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /health | Estado del servicio |
| POST | /api/archivos | Subir archivo |
| GET | /api/archivos/:filename | Descargar archivo |
| GET | /api/archivos/:filename/info | Metadata del archivo |
| DELETE | /api/archivos/:filename | Eliminar archivo |

## Ejemplos de uso
```bash
# Subir archivo
curl -X POST http://localhost:3004/api/archivos \
  -H "x-user-id: 1" \
  -F "archivo=@/ruta/a/imagen.jpg"

# Obtener info
curl http://localhost:3004/api/archivos/<uuid>.jpg/info

# Descargar
curl -o descargado.jpg http://localhost:3004/api/archivos/<uuid>.jpg

# Eliminar
curl -X DELETE http://localhost:3004/api/archivos/<uuid>.jpg
```

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| PORT | Puerto del servicio (default: 3004) |
| MAX_FILE_SIZE_MB | Tamaño máximo en MB (default: 5) |
| UPLOAD_DIR | Directorio de uploads (default: uploads) |
| ALLOWED_TYPES | Tipos MIME permitidos separados por coma |

## Stack

- Node.js 22
- Express 5
- Multer
- UUID
- Docker + Docker Compose

## Estructura
```
src/
├── controllers/
│   └── archivo.controller.js     # Subir, obtener, info, eliminar
├── middleware/
│   └── validate.middleware.js    # Manejo de errores de multer
├── routes/
│   └── archivo.routes.js         # Definición de endpoints
├── config/
│   └── multer.config.js          # Storage, filtros y límites
└── app.js                        # Entry point
uploads/
└── .gitkeep                      # Carpeta en repo, archivos ignorados
```
