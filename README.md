# AI.OS - Sistema Operativo de IA

Una aplicación full-stack de chat con inteligencia artificial con estética cyberpunk oscura, autenticación OAuth, y soporte para múltiples conversaciones.

## 🚀 Características

- **Autenticación OAuth**: Integración con Manus OAuth
- **Chat con IA**: Integración con OpenRouter API (GPT-3.5, Llama 2, Mistral)
- **Multiconversación**: Soporte para múltiples sesiones de chat por usuario
- **Persistencia**: Base de datos MySQL con Drizzle ORM
- **Notificaciones**: Sistema de notificaciones en tiempo real con estética cyberpunk
- **Interfaz Cyberpunk**: Diseño oscuro con colores neón (cian, magenta)
- **Tipografía Monoespaciada**: Estética de terminal/sistema operativo

## 🛠️ Stack Tecnológico

### Backend
- **Node.js** con Express 4
- **tRPC 11** para APIs type-safe
- **Drizzle ORM** con MySQL
- **OpenRouter API** para modelos de IA

### Frontend
- **React 19** con Vite
- **Tailwind CSS 4** para estilos
- **TypeScript** para type safety
- **Wouter** para enrutamiento

## 📋 Requisitos

- Node.js 18+
- MySQL 5.7+
- OpenRouter API Key

## 🔧 Instalación Local

```bash
# Clonar repositorio
git clone https://github.com/tu-usuario/ai-os-mobile.git
cd ai-os-mobile

# Instalar dependencias
pnpm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales

# Ejecutar migraciones de BD
pnpm db:push

# Iniciar servidor de desarrollo
pnpm dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🌐 Despliegue en Render

1. Conectar repositorio GitHub a Render
2. Crear nuevo servicio web
3. Configurar variables de entorno:
   - `DATABASE_URL`: Conexión a MySQL
   - `OPENROUTER_API_KEY`: Tu API key de OpenRouter
   - `JWT_SECRET`: Clave para sesiones
   - Otras variables según `.env.example`

4. Comando de build: `pnpm install && pnpm build`
5. Comando de inicio: `pnpm start`

## 📚 Estructura del Proyecto

```
ai-os-mobile/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Componentes de páginas
│   │   ├── components/    # Componentes reutilizables
│   │   ├── contexts/      # React contexts
│   │   └── lib/           # Utilidades
│   └── public/            # Archivos estáticos
├── server/                # Backend Express
│   ├── routers.ts         # tRPC procedures
│   ├── db.ts              # Funciones de BD
│   ├── openrouter.ts      # Integración con OpenRouter
│   └── _core/             # Infraestructura
├── drizzle/               # Esquema y migraciones
└── package.json
```

## 🧪 Testing

```bash
# Ejecutar tests
pnpm test

# Tests con cobertura
pnpm test:coverage
```

## 🔐 Seguridad

- Autenticación OAuth con Manus
- Variables de entorno para secretos
- Validación de entrada con Zod
- Protección de rutas con `protectedProcedure`

## 📝 Variables de Entorno Requeridas

- `DATABASE_URL`: Conexión MySQL
- `OPENROUTER_API_KEY`: API key de OpenRouter
- `JWT_SECRET`: Clave para sesiones
- `VITE_APP_ID`: ID de aplicación Manus
- `OAUTH_SERVER_URL`: URL del servidor OAuth
- `VITE_OAUTH_PORTAL_URL`: URL del portal de login

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT.

## 👨‍💻 Autor

Desarrollado con ❤️ usando Manus

## 🆘 Soporte

Para reportar bugs o solicitar features, abre un issue en GitHub.

---

**AI.OS** - Sistema Operativo de IA | Powered by Manus
