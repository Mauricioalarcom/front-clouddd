# 🎬 Demo del Sistema de Gestión de Cine

## 🚀 Ejecutar el Proyecto con Datos Mock

Este proyecto está configurado para funcionar **sin necesidad de las APIs del backend**. Utiliza datos simulados (mock) para que puedas ver y probar todas las funcionalidades.

### ⚡ Inicio Rápido

1. **Navegar al directorio del proyecto:**
   ```bash
   cd cinema-frontend
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar el proyecto:**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

¡Y listo! 🎉 El proyecto funcionará completamente con datos simulados.

## 📱 Funcionalidades Disponibles

### 🏠 Landing Page
- Página de inicio atractiva con animaciones
- Información sobre las características del sistema
- Navegación al dashboard

### 📊 Dashboard
- Resumen general del sistema
- Métricas de películas, salas, usuarios y reservas
- Estado de servicios (simulado)
- Películas más populares
- Acciones rápidas

### 🎬 Gestión de Películas
- **Listar películas** con información detallada
- **Crear nuevas películas** con formulario completo
- **Editar películas** existentes
- **Eliminar películas**
- **Buscar películas** por título o director
- **Gestionar géneros** de películas
- **Vista previa de pósters** (URLs simuladas)

### 🏢 Gestión de Salas
- **Listar salas** con información de capacidad y tipo
- **Crear nuevas salas** (2D, 3D, IMAX)
- **Editar salas** existentes
- **Eliminar salas**
- **Crear asientos** para las salas con distribución personalizable
- **Gestionar horarios** de proyección
- **Asignar películas** a horarios específicos

### 🎫 Gestión de Reservas
- **Listar reservas** con información completa
- **Crear nuevas reservas** para usuarios
- **Editar reservas** existentes
- **Cancelar reservas**
- **Eliminar reservas**
- **Procesar pagos** con diferentes métodos
- **Ver historial** de reservas por usuario

### 👥 Gestión de Usuarios
- **Listar usuarios** registrados
- **Crear nuevos usuarios**
- **Editar usuarios** existentes
- **Eliminar usuarios**
- **Ver reservas** de cada usuario
- **Información de contacto** completa

### 📈 Analíticas y Reportes
- **Dashboard analítico** con métricas generales
- **Análisis de ingresos** con gráficos
- **Películas más populares** con estadísticas
- **Ocupación de salas** con gráficos de pastel
- **Comportamiento de usuarios** con segmentación
- **Top usuarios** por gasto total
- **Filtros por período** (día, semana, mes, año)

## 🎨 Características de la Interfaz

### ✨ Diseño Moderno
- **Tema oscuro/claro** con persistencia
- **Diseño responsive** para todos los dispositivos
- **Animaciones fluidas** con Framer Motion
- **Iconos modernos** de Lucide React
- **Gráficos interactivos** con Recharts

### 🔧 Funcionalidades UX
- **Búsqueda en tiempo real**
- **Modales para formularios** complejos
- **Tablas interactivas** con paginación
- **Notificaciones toast** para feedback
- **Estados de carga** simulados
- **Validación de formularios**

## 📊 Datos Simulados Incluidos

### 🎬 Películas (5 películas)
- Avatar: El Camino del Agua
- Top Gun: Maverick
- Black Panther: Wakanda Forever
- El Gato con Botas: El Último Deseo
- Black Adam

### 🏢 Salas (5 salas)
- Sala 1 - IMAX (200 asientos)
- Sala 2 - 3D (150 asientos)
- Sala 3 - 2D (120 asientos)
- Sala 4 - VIP (80 asientos)
- Sala 5 - 3D (180 asientos, inactiva)

### 👥 Usuarios (5 usuarios)
- Juan Pérez, María García, Carlos López, Ana Martínez, Luis Rodríguez

### 🎫 Reservas (5 reservas)
- Diferentes estados: CONFIRMED, PENDING, CANCELLED
- Asignadas a diferentes usuarios y películas
- Montos y fechas variadas

### 📈 Analíticas
- Métricas de ingresos por período
- Estadísticas de ocupación de salas
- Comportamiento de usuarios segmentado
- Películas más populares

## 🔄 Cambiar a APIs Reales

Si quieres conectar con las APIs reales del backend:

1. **Editar el archivo `src/services/api.js`**
2. **Cambiar `USE_MOCK_DATA` a `false`**
3. **Descomentar las líneas de configuración de Axios**
4. **Configurar las URLs de las APIs en el archivo `.env`**

## 🛠️ Scripts Disponibles

- `npm run dev` - Ejecutar en modo desarrollo
- `npm run build` - Construir para producción
- `npm run preview` - Previsualizar build de producción
- `npm run lint` - Ejecutar linter

## 🎯 Próximos Pasos

1. **Explora todas las secciones** del sistema
2. **Prueba las funcionalidades** de CRUD
3. **Interactúa con los gráficos** de analíticas
4. **Cambia entre temas** claro y oscuro
5. **Prueba en diferentes dispositivos** (responsive)

¡Disfruta explorando el sistema de gestión de cine! 🍿🎬
