# Sistema de Gestión de Cine - Frontend

Un sistema completo de gestión de cine desarrollado con React, Vite y Tailwind CSS que consume las APIs del backend de cines en AWS.

## 🎬 Características

- **Gestión de Películas**: CRUD completo para películas, géneros y catálogo
- **Gestión de Salas**: Administración de salas, asientos y configuraciones
- **Sistema de Reservas**: Reservas de tickets con procesamiento de pagos
- **Gestión de Usuarios**: Administración de usuarios y perfiles
- **Analíticas Avanzadas**: Dashboard con métricas y reportes detallados
- **Tema Oscuro/Claro**: Interfaz adaptable con modo oscuro
- **Responsive Design**: Diseño adaptable para todos los dispositivos
- **Animaciones**: Interfaz fluida con animaciones de Framer Motion

## 🚀 Tecnologías Utilizadas

- **React 18** - Biblioteca de UI
- **Vite** - Herramienta de construcción
- **Tailwind CSS** - Framework de CSS
- **Framer Motion** - Animaciones
- **React Router** - Enrutamiento
- **Axios** - Cliente HTTP
- **Recharts** - Gráficos y visualizaciones
- **Lucide React** - Iconos

## 📋 Prerrequisitos

- Node.js 16+ 
- npm o yarn
- Backend de cines en AWS ejecutándose

## 🛠️ Instalación

### 🚀 Instalación y Ejecución

El proyecto está configurado para consumir el backend de cines en AWS.

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd cinema-frontend
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Configurar variables de entorno (opcional)**
   ```bash
   cp env.example .env
   ```
   
   El archivo `.env` ya está configurado con las URLs del backend de AWS:
   ```env
   VITE_GATEWAY_URL=http://lb-prod-334067846.us-east-1.elb.amazonaws.com
   VITE_MOVIES_API_URL=http://lb-prod-334067846.us-east-1.elb.amazonaws.com
   VITE_ROOMS_API_URL=http://lb-prod-334067846.us-east-1.elb.amazonaws.com
   VITE_RESERVATIONS_API_URL=http://lb-prod-334067846.us-east-1.elb.amazonaws.com
   VITE_ANALYTICS_API_URL=http://lb-prod-334067846.us-east-1.elb.amazonaws.com
   ```

4. **Ejecutar el proyecto**
   ```bash
   npm run dev
   # o
   yarn dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

¡Y listo! 🎉 El proyecto se conectará automáticamente con el backend de cines en AWS.

## 🏗️ Estructura del Proyecto

```
cinema-frontend/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   ├── Table.jsx
│   │   ├── Toast.jsx
│   │   └── ThemeToggle.jsx
│   ├── context/            # Contextos de React
│   │   └── ThemeContext.jsx
│   ├── pages/              # Páginas de la aplicación
│   │   ├── Dashboard.jsx
│   │   ├── Movies.jsx
│   │   ├── Rooms.jsx
│   │   ├── Reservations.jsx
│   │   ├── Users.jsx
│   │   ├── Analytics.jsx
│   │   └── LandingPage.jsx
│   ├── services/           # Servicios de API
│   │   └── api.js
│   ├── App.jsx             # Componente principal
│   ├── main.jsx           # Punto de entrada
│   └── index.css          # Estilos globales
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🔧 Scripts Disponibles

- `npm run dev` - Ejecutar en modo desarrollo
- `npm run build` - Construir para producción
- `npm run preview` - Previsualizar build de producción
- `npm run lint` - Ejecutar linter

## 📱 Funcionalidades por Módulo

### 🎬 Películas
- Listar películas con paginación
- Crear, editar y eliminar películas
- Búsqueda de películas
- Gestión de géneros
- Vista previa de pósters

### 🏢 Salas
- Gestión de salas de proyección
- Configuración de asientos
- Creación de horarios
- Tipos de pantalla (2D, 3D, IMAX)
- Distribución de asientos por tipo

### 🎫 Reservas
- Sistema de reservas completo
- Procesamiento de pagos
- Gestión de estados de reserva
- Asignación de asientos
- Historial de reservas por usuario

### 👥 Usuarios
- Gestión de usuarios registrados
- Perfiles de usuario
- Historial de reservas por usuario
- Información de contacto

### 📊 Analíticas
- Dashboard con métricas generales
- Análisis de ingresos
- Películas más populares
- Ocupación de salas
- Comportamiento de usuarios
- Gráficos interactivos

## 🎨 Temas y Personalización

El sistema incluye soporte para tema claro y oscuro con persistencia en localStorage. Los temas se pueden personalizar editando `tailwind.config.js`.

## 🔌 Integración con APIs

El frontend se conecta con el backend de cines en AWS:

- **Backend URL**: `http://lb-prod-334067846.us-east-1.elb.amazonaws.com`
- **Gateway API** - Orquestación de servicios
- **Movies API** - Gestión de películas
- **Rooms API** - Gestión de salas
- **Reservations API** - Gestión de reservas y usuarios
- **Analytics API** - Análisis y reportes

## 🚀 Despliegue

### Build para Producción
```bash
npm run build
```

Los archivos estáticos se generarán en la carpeta `dist/`.

### Variables de Entorno para Producción
Asegúrate de configurar las URLs correctas de las APIs en el archivo `.env` antes del build.

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte o preguntas, por favor contacta al equipo de desarrollo o crea un issue en el repositorio.

---

Desarrollado con ❤️ para la gestión moderna de cines.
