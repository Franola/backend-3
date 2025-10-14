# 🐾 AdoptMe - Pet Adoption API

Una API RESTful completa para la gestión de adopciones de mascotas, desarrollada con Node.js, Express y MongoDB. Este proyecto permite gestionar usuarios, mascotas y adopciones de manera eficiente y escalable.

## 🚀 Características Principales

- **Gestión de Usuarios**: Registro y autenticación
- **Gestión de Mascotas**: CRUD completo para mascotas disponibles para adopción
- **Sistema de Adopciones**: Proceso completo de adopción y seguimiento
- **API Documentada**: Documentación completa con Swagger UI
- **Testing**: Suite completa de pruebas con Mocha, Chai y Supertest
- **Mocking**: Generación de datos de prueba con Faker.js
- **Containerización**: Soporte Docker para despliegue

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js, Express.js
- **Base de Datos**: MongoDB con Mongoose
- **Documentación**: Swagger UI + Swagger JSDoc
- **Testing**: Mocha, Chai, Supertest
- **Mocking**: Faker.js
- **Contenedorización**: Docker
- **Gestión de Archivos**: Multer para uploads

## 📋 Prerequisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 16 o superior)
- **MongoDB** (local o Atlas)
- **Docker** (opcional, para contenedorización)
- **Git**

## 🔧 Instalación

### Instalación Local

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/Franola/backend-3.git
   cd backend-3
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Configura las variables de entorno**
   
   Crea un archivo `.env` en la raíz del proyecto:
   ```env
   MONGO_URI=mongodb://localhost:27017/CoderApp
   # O para MongoDB Atlas:
   # MONGO_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/CoderApp
   ```

4. **Inicia el servidor**
   ```bash
   npm start
   ```

### Instalación con Docker

#### Opción 1: Usar imagen desde Docker Hub (Recomendado)

```bash
# Descargar y ejecutar directamente
docker run -p 8080:8080 -e MONGO_URI="tu_uri_mongodb" franc2/adoptme-backend-3:latest
```

#### Opción 2: Construir imagen localmente

1. **Construye la imagen Docker**
   ```bash
   docker build -t adoptme-api .
   ```

2. **Ejecuta el contenedor**
   ```bash
   docker run -p 8080:8080 --env-file .env adoptme-api
   ```

## 🌐 Endpoints Principales

### 👥 Usuarios (`/api/users`)
- `GET /api/users` - Obtener todos los usuarios
- `GET /api/users/:uid` - Obtener usuario por ID
- `POST /api/users` - Crear nuevo usuario
- `PUT /api/users/:uid` - Actualizar usuario
- `DELETE /api/users/:uid` - Eliminar usuario

### 🐕 Mascotas (`/api/pets`)
- `GET /api/pets` - Obtener todas las mascotas
- `GET /api/pets/:pid` - Obtener mascota por ID
- `POST /api/pets` - Crear nueva mascota
- `PUT /api/pets/:pid` - Actualizar mascota
- `DELETE /api/pets/:pid` - Eliminar mascota
- `POST /api/pets/:pid/image` - Crear nueva mascota con una imagen

### 🤝 Adopciones (`/api/adoptions`)
- `GET /api/adoptions` - Obtener todas las adopciones
- `GET /api/adoptions/:aid` - Obtener adopción por ID
- `POST /api/adoptions/:uid/:pid` - Crear nueva adopción

### 🎭 Mocks (`/api/mocks`)
- `GET /api/mocks/mockingpets` - Generar mascotas de prueba
- `POST /api/mocks/generateData` - Generar datos completos de prueba
- `GET /api/mocks/mockingusers` - Generar usuarios de prueba

## 📚 Documentación API

La documentación completa de la API está disponible a través de Swagger UI:

- **URL Local**: [http://localhost:8080/api-docs](http://localhost:8080/api-docs)

La documentación incluye:
- Descripción detallada de todos los endpoints
- Esquemas de datos
- Ejemplos de peticiones y respuestas
- Códigos de estado HTTP

## 🧪 Testing

El proyecto incluye una suite completa de pruebas:

```bash
# Ejecutar pruebas de mascotas
npx mocha ./tests/pets.test.js

# Ejecutar pruebas de usuarios
npx mocha ./tests/users.test.js

# Ejecutar pruebas con Supertest
npx mocha ./tests/supertest.test.js

# Ejecutar todas las pruebas
npx mocha ./tests/*.test.js
```

### Tipos de Pruebas

- **Pruebas de DAO**: Verifican operaciones de base de datos
- **Pruebas de API**: Validan endpoints y respuestas
- **Pruebas de Integración**: Comprueban flujos completos

## 📁 Estructura del Proyecto

```
adoptme/
├── src/
│   ├── app.js                 # Configuración principal de Express
│   ├── controllers/           # Controladores de negocio
│   │   ├── adoptions.controller.js
│   │   ├── pets.controller.js
│   │   └── users.controller.js
│   ├── dao/                   # Capa de acceso a datos
│   │   ├── models/           # Modelos de MongoDB
│   │   ├── adoptionDAO.js
│   │   ├── petsDAO.js
│   │   └── usersDAO.js
│   ├── dto/                  # Objetos de transferencia de datos
│   ├── repository/           # Patrón Repository
│   ├── routes/              # Definición de rutas
│   ├── services/            # Lógica de negocio
│   └── utils/               # Utilidades y helpers
│       └── docs/            # Documentación Swagger
├── tests/                   # Suite de pruebas
├── public/                  # Archivos estáticos
├── dockerfile              # Configuración Docker
└── package.json            # Dependencias y scripts
```

## 🏗️ Arquitectura

El proyecto sigue una arquitectura por capas:

1. **Rutas**: Definen los endpoints y validaciones básicas
2. **Controladores**: Manejan la lógica HTTP y coordinan servicios
3. **Servicios**: Contienen la lógica de negocio
4. **Repositorios**: Implementan el patrón Repository
5. **DAO**: Capa de acceso directo a datos
6. **Modelos**: Esquemas de MongoDB con Mongoose

## 🌍 Variables de Entorno

| `MONGO_URI` | URL de conexión a MongoDB | `mongodb://localhost:27017/CoderApp` |

## 🐳 Docker

### 📦 Imagen disponible en Docker Hub

**🔗 [Repositorio en Docker Hub](https://hub.docker.com/repository/docker/franc2/adoptme-backend-3/general)**

### 🚀 Uso rápido con Docker Hub

```bash
# Descargar y ejecutar la imagen directamente desde Docker Hub
docker run -p 8080:8080 -e MONGO_URI="tu_uri_mongodb" franc2/adoptme-backend-3:latest
```

### 🛠️ Construcción local

```bash
# Construir la imagen localmente
docker build -t adoptme-api .

# Ejecutar el contenedor con variables de entorno
docker run -p 8080:8080 --env-file .env adoptme-api

# Ejecutar en modo interactivo para debugging
docker run -it -p 8080:8080 --env-file .env adoptme-api bash
```

### 🌐 Acceso a la aplicación

Una vez que el contenedor esté ejecutándose:

- **API Base**: http://localhost:8080
- **Documentación Swagger**: http://localhost:8080/api-docs
- **Health Check**: http://localhost:8080 (debería retornar el mensaje de API funcionando)

## 📊 Base de Datos

### Esquemas Principales

**Usuario**
```javascript
{
  first_name: String (required),
  last_name: String (required),
  email: String (required, unique),
  password: String (required),
  role: String (default: "user"),
  pets: [ObjectId] (ref: Pet)
}
```

**Mascota**
```javascript
{
  name: String (required),
  specie: String (required),
  birthDate: Date (required),
  adopted: Boolean (default: false),
  owner: ObjectId (ref: User),
  image: String
}
```

**Adopción**
```javascript
{
  owner: ObjectId (ref: User, required),
  pet: ObjectId (ref: Pet, required),
  adoptionDate: Date (default: now)
}
```

## 👥 Autores

- **Francisco Javier Ciarallo** - *Desarrollo inicial* - [@Franola](https://github.com/Franola)