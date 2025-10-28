# 🎬 Configuración del Backend de Cines - Sistema de Fallback

## 📋 Resumen de Cambios

He configurado el frontend para consumir **únicamente tu backend de cines** deployado en AWS, con un sistema de fallback a datos de demostración si el backend no está disponible.

## 🚀 ¿Qué se implementó?

### 1. Consumo Directo del Backend de Cines
- **Backend principal**: Tu backend de cines deployado en AWS (`lb-prod-334067846.us-east-1.elb.amazonaws.com`)
- **Fallback automático**: Si el backend no responde en 10 segundos, usa datos de demostración
- **Logging específico**: Muestra en consola la conexión con tu backend de cines

### 2. Configuración de URLs (cada API en su puerto específico)
```javascript
const BASE_URLS = {
  gateway: "http://lb-prod-334067846.us-east-1.elb.amazonaws.com:3004",
  movies: "http://lb-prod-334067846.us-east-1.elb.amazonaws.com:3001",
  rooms: "http://lb-prod-334067846.us-east-1.elb.amazonaws.com:3002",
  reservations: "http://lb-prod-334067846.us-east-1.elb.amazonaws.com:3003",
  analytics: "http://lb-prod-334067846.us-east-1.elb.amazonaws.com:3005",
};
```

### 3. Función Helper de Fallback
```javascript
const tryApiWithFallback = async (apiCall, mockCall, serviceName) => {
  try {
    console.log(`🔄 Intentando conectar con ${serviceName}...`);
    const result = await apiCall();
    console.log(`✅ ${serviceName} conectado exitosamente`);
    return result;
  } catch (error) {
    console.warn(`⚠️ ${serviceName} no disponible, usando datos mock:`, error.message);
    return await mockCall();
  }
};
```

## 🎯 Cómo Funciona

### Cuando el Backend está Disponible
1. El frontend intenta conectar con el backend de AWS
2. Si la conexión es exitosa, usa datos reales
3. Muestra en consola: `✅ Movies API conectado exitosamente`

### Cuando el Backend NO está Disponible
1. El frontend intenta conectar con el backend de AWS
2. Si falla (timeout de 10 segundos), automáticamente usa datos mock
3. Muestra en consola: `⚠️ Movies API no disponible, usando datos mock`

## 🔍 Verificación en Consola

Abre las **Herramientas de Desarrollador** (F12) y ve a la pestaña **Console** para ver:

- `🔄 Intentando conectar con Movies API...`
- `✅ Movies API conectado exitosamente` (si funciona)
- `⚠️ Movies API no disponible, usando datos mock` (si falla)

## 🚀 Cómo Probar

### 1. Ejecutar el Frontend
```bash
cd cinema-frontend
npm run dev
```

### 2. Abrir en el Navegador
```
http://localhost:3000
```

### 3. Verificar en Consola
- Abre F12 → Console
- Navega por las diferentes páginas
- Observa los mensajes de conexión

## 📊 APIs Configuradas con Fallback

### ✅ Movies API
- `getMovies()` - Listar películas
- `getMovie()` - Obtener película por ID
- `createMovie()` - Crear película
- `updateMovie()` - Actualizar película
- `deleteMovie()` - Eliminar película
- `searchMovies()` - Buscar películas
- `getGenres()` - Listar géneros

### ✅ Analytics API
- `getAnalyticsDashboard()` - Dashboard principal
- `getRevenueAnalytics()` - Análisis de ingresos
- `getPopularMovies()` - Películas populares
- `getOccupancyAnalytics()` - Ocupación de salas

### ✅ Health Check
- `getServicesHealth()` - Estado de todos los servicios

## 🔧 Configuración Avanzada

### Cambiar Timeout
```javascript
// En src/services/api.js
const instance = axios.create({
  baseURL,
  timeout: 10000, // Cambiar este valor (en milisegundos)
  // ...
});
```

### Forzar Solo Datos Mock
```javascript
// En src/services/api.js
const USE_MOCK_DATA = true; // Cambiar a true
```

### Cambiar URL del Backend
```javascript
// En src/services/api.js
const BASE_URLS = {
  gateway: "http://tu-nueva-url.com",
  // ...
};
```

## 🐛 Solución de Problemas

### El Frontend No Carga
1. Verificar que `npm install` se ejecutó correctamente
2. Verificar que no hay errores en la consola
3. Verificar que el puerto 3000 está libre

### Solo Aparecen Datos Mock
1. Verificar que el backend de AWS está ejecutándose
2. Verificar la conectividad de red
3. Revisar los logs en la consola del navegador

### Errores de CORS
1. Verificar que el backend tiene CORS configurado
2. Verificar que las URLs son correctas

## 📝 Notas Importantes

- **El sistema es transparente**: Los componentes no saben si están usando datos reales o mock
- **Fallback automático**: No requiere intervención manual
- **Logging detallado**: Fácil de debuggear
- **Configuración flexible**: Fácil de modificar URLs y timeouts

## 🎉 Resultado

Ahora el frontend funcionará **siempre**, independientemente del estado del backend:
- ✅ Backend disponible → Usa datos reales
- ✅ Backend no disponible → Usa datos mock automáticamente
- ✅ Experiencia de usuario consistente
- ✅ Fácil de debuggear y mantener
