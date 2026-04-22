# MERN App Example - Backend

Un ejemplo de aplicación MERN (MongoDB, Express, React, Node.js) que implementa un backend para gestión de usuarios y productos con autenticación JWT.

## Características

- **Autenticación de Usuarios**: Registro y login con JWT
- **Gestión de Productos**: CRUD completo de productos
- **Validación de Datos**: Validaciones robustas con express-validator
- **Seguridad**: Hashing de contraseñas con bcrypt, CORS, Helmet
- **Base de Datos**: MongoDB con Mongoose
- **Manejo de Errores**: Utilidades personalizadas para errores y respuestas HTTP

## Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación basada en tokens
- **bcryptjs** - Hashing de contraseñas
- **express-validator** - Validación de datos
- **multer** - Manejo de archivos (imágenes de productos)
- **cors** - Cross-Origin Resource Sharing
- **helmet** - Seguridad HTTP
- **morgan** - Logging de requests
- **dotenv** - Variables de entorno

## Estructura del Proyecto

```
backend/
├── src/
│   ├── controllers/     # Controladores de la aplicación
│   ├── database/
│   │   └── connection.js # Conexión a MongoDB
│   ├── middlewares/     # Middlewares personalizados
│   ├── models/
│   │   ├── User.js      # Modelo de Usuario
│   │   └── product.js   # Modelo de Producto
│   ├── routes/          # Definición de rutas
│   ├── utils/
│   │   ├── appError.js  # Clase de error personalizada
│   │   ├── asynHandler.js # Manejador de funciones asíncronas
│   │   └── httpsCodes.js # Códigos de estado HTTP
│   └── validators/
│       ├── app.js
│       ├── authValidators.js    # Validadores de autenticación
│       └── productValidator.js  # Validadores de productos
├── .env.example         # Variables de entorno de ejemplo
├── package.json         # Dependencias y scripts
└── server.js            # Punto de entrada de la aplicación
```

## Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd mern-app-example/backend
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Configura las variables de entorno:
   - Copia `.env.example` a `.env`
   - Completa las variables requeridas:
     ```
     NODE_ENV=development
     PORT=5000
     MONGODB_URI=tu-mongodb-uri
     JWT_SECRET=tu-secreto-jwt
     JWT_EXPIRES_IN=7d
     CORS_ORIGIN=http://localhost:3000
     ```

4. Asegúrate de tener MongoDB corriendo localmente o configura una URI de MongoDB Atlas.

## Uso

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm start
```

La aplicación se ejecutará en `http://localhost:5000` (o el puerto configurado).

## API Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión

### Productos
- `GET /api/products` - Obtener todos los productos
- `POST /api/products` - Crear nuevo producto (requiere autenticación)
- `GET /api/products/:id` - Obtener producto por ID
- `PUT /api/products/:id` - Actualizar producto (requiere autenticación)
- `DELETE /api/products/:id` - Eliminar producto (requiere autenticación)

## Modelos de Datos

### Usuario
```javascript
{
  name: String,
  email: String,
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Producto
```javascript
{
  name: String,
  description: String,
  price: Number,
  stock: Number,
  image: String,
  createdBy: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## Validaciones

- **Registro**: Nombre (2-50 chars), email válido, contraseña (mín 8 chars, 1 mayúscula, 1 número)
- **Login**: Email válido, contraseña requerida
- **Producto**: Nombre (2-100), descripción (5-500), precio >=0, stock >=0

## Manejo de Errores

La aplicación utiliza una clase `AppError` personalizada para manejar errores de manera consistente, devolviendo respuestas JSON estructuradas con códigos de estado HTTP apropiados.

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia ISC.

## Contacto

Jesús Vázquez - jesus.vazquez.alp@cbtis258.edu.mx

Enlace del proyecto: [https://github.com/tu-usuario/mern-app-example](https://github.com/tu-usuario/mern-app-example)</content>
<parameter name="filePath">c:\jisus 4-a prog\mern-app example-JAVR\README.md