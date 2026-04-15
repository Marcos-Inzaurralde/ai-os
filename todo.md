# AI.OS - TODO List

## Arquitectura & Configuración
- [x] Esquema de base de datos MySQL con Drizzle ORM (conversaciones, mensajes, configuración de sistema)
- [x] Variables de entorno para OpenRouter API Key
- [ ] Configuración de despliegue en Render/Railway con GitHub integration

## Autenticación & Seguridad
- [x] Inicializar proyecto con Manus OAuth (scaffold web-db-user)
- [x] Proteger rutas que requieren autenticación
- [x] Implementar middleware de verificación de usuario en tRPC procedures
- [x] Validar que solo usuarios autenticados accedan al chat

## Base de Datos
- [x] Tabla `conversations` (id, userId, title, systemPrompt, createdAt, updatedAt)
- [x] Tabla `messages` (id, conversationId, role, content, createdAt)
- [x] Tabla `systemConfig` (id, userId, defaultSystemPrompt, model, temperature, maxTokens)
- [x] Migraciones y push a base de datos con `pnpm db:push`

## Interfaz Visual - Estética Cyberpunk
- [x] Diseño oscuro con paleta de colores neón (cian, magenta, verde lima)
- [x] Tipografía monoespaciada (IBM Plex Mono, Space Mono)
- [x] Efectos visuales: glows, scanlines, terminal-like borders
- [x] Sidebar de navegación lateral con lista de conversaciones
- [ ] Panel principal con AIChatBox integrado (usar componente existente)
- [x] Barra superior con título "AI.OS" y opciones de usuario
- [x] SystemPromptEditor para editar prompts
- [x] SettingsPanel para configurar modelo y parámetros

## Gestión de Conversaciones
- [x] Crear nueva conversación (POST /api/trpc/conversations.create)
- [x] Listar conversaciones del usuario (GET /api/trpc/conversations.list)
- [x] Renombrar conversación (PATCH /api/trpc/conversations.rename)
- [x] Eliminar conversación (DELETE /api/trpc/conversations.delete)
- [x] Cargar historial de una conversación específica
- [x] Persistencia automática de mensajes en base de datos

## Integración con IA
- [x] Configurar cliente de OpenRouter con API Key
- [ ] Implementar streaming de respuestas desde OpenRouter
- [x] Soporte para múltiples modelos (OpenAI, Mistral, Llama, etc.)
- [ ] Renderizado de markdown en mensajes con Streamdown
- [x] Manejo de errores y fallback si API falla

## Personalidad del Sistema
- [x] Campo editable para prompt de sistema por conversación
- [x] Interfaz para editar configuración global (modelo, temperatura, max tokens)
- [x] Guardar configuración en base de datos
- [x] Aplicar prompt de sistema en cada request a OpenRouter

## Componentes React
- [x] DashboardLayout con sidebar y main content area
- [ ] AIChatBox (ya disponible en template, integrar en Dashboard)
- [x] ConversationList (sidebar con conversaciones)
- [x] ConversationHeader (título y opciones)
- [x] SystemPromptEditor (modal para editar prompt)
- [x] SettingsPanel (configuración de modelo, temperatura, etc.)

## tRPC Procedures
- [x] `conversations.create` - Crear nueva conversación
- [x] `conversations.list` - Listar conversaciones del usuario
- [x] `conversations.rename` - Renombrar conversación
- [x] `conversations.delete` - Eliminar conversación
- [x] `conversations.getById` - Obtener conversación con historial
- [x] `messages.send` - Enviar mensaje y obtener respuesta con OpenRouter
- [x] `systemConfig.get` - Obtener configuración del sistema
- [x] `systemConfig.update` - Actualizar configuración del sistema

## Tests Unitarios (Vitest)
- [x] Test: Crear conversación como usuario autenticado
- [x] Test: Listar conversaciones del usuario
- [x] Test: Agregar mensajes a conversación
- [x] Test: Obtener mensajes de conversación
- [x] Test: Crear/actualizar configuración del sistema
- [x] Test: Obtener configuración del sistema
- [x] Test: Integración con OpenRouter API

## Despliegue
- [ ] Exportar proyecto a GitHub
- [ ] Configurar secrets en Render/Railway (OPENROUTER_API_KEY, DATABASE_URL, etc.)
- [ ] Deploy inicial en Render o Railway
- [ ] Validar que OAuth callback funciona en producción
- [ ] Probar chat con IA en producción

## Documentación
- [ ] README con instrucciones de setup local
- [ ] Guía de despliegue en Render/Railway
- [ ] Documentación de API tRPC
- [ ] Instrucciones para obtener API keys (OpenRouter, Hugging Face)

## Mejoras Futuras (Post-MVP)
- [ ] Exportar conversaciones a PDF/JSON
- [ ] Compartir conversaciones con otros usuarios
- [ ] Historial de búsqueda en conversaciones
- [ ] Temas personalizables (más variantes cyberpunk)
- [ ] Soporte para archivos adjuntos
- [ ] Integración con modelos locales vía Hugging Face Inference API


## Notificaciones Personalizadas
- [x] Crear componente NotificationToast con estética cyberpunk
- [x] Implementar hook useNotification para mostrar toasts
- [ ] Agregar notificaciones para respuestas de IA exitosas
- [ ] Agregar notificaciones para errores de API
- [ ] Agregar notificaciones para CRUD de conversaciones
- [ ] Agregar notificaciones para cambios de configuración

## Diagnóstico y Reparación
- [x] Verificar que OpenRouter está configurado correctamente
- [x] Reemplazar modelo OpenAI por modelos disponibles en OpenRouter
- [x] Testear conexión con OpenRouter
- [ ] Validar respuestas de IA en tiempo real
- [ ] Verificar persistencia de conversaciones
- [ ] Revisar logs de errores del servidor

## Despliegue
- [ ] Exportar proyecto a GitHub
- [ ] Configurar secretos en plataforma de despliegue
- [ ] Desplegar en Render o Railway
- [ ] Validar que la app está en línea
- [ ] Realizar test de humo en producción
