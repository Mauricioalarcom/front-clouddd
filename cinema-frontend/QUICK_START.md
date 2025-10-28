# 🚀 Inicio Rápido - Frontend de Cines

## Configuración Completada ✅

El frontend ya está configurado para consumir el backend de cines en AWS:
- **Backend URL**: `http://lb-prod-334067846.us-east-1.elb.amazonaws.com`
- **Modo**: APIs reales (no datos mock)

## Pasos para Ejecutar

1. **Instalar dependencias**
   ```bash
   cd cinema-frontend
   npm install
   ```

2. **Ejecutar el proyecto**
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## Cambios Realizados

- ✅ Configurado `src/services/api.js` para usar el backend de AWS
- ✅ Deshabilitado el modo mock (`USE_MOCK_DATA = false`)
- ✅ Actualizado `env.example` con las URLs del backend
- ✅ Actualizado `README.md` con la nueva configuración

## Estructura de APIs

El frontend consume las siguientes APIs del backend:
- **Movies API** - Gestión de películas y géneros
- **Rooms API** - Gestión de salas y horarios
- **Reservations API** - Gestión de reservas y usuarios
- **Analytics API** - Reportes y métricas
- **Gateway API** - Orquestación de servicios

## Notas Importantes

- El backend debe estar ejecutándose en AWS
- Todas las APIs están configuradas para usar la misma URL base
- El timeout está configurado en 30 segundos
- Los errores de API se muestran en la consola del navegador

## Solución de Problemas

Si hay problemas de conexión:
1. Verificar que el backend esté ejecutándose
2. Revisar la consola del navegador para errores
3. Verificar la conectividad de red
4. Comprobar que la URL del backend sea correcta