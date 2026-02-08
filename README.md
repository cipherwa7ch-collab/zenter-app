# ⚡ ZENTER - Stoic Productivity PWA

Una Progressive Web App (PWA) minimalista para gestionar tu día con filosofía estoica.

## ✨ Características

- 📱 **PWA Completa** - Instálala como app nativa en tu teléfono
- 🔔 **Notificaciones Push** - Recordatorios para tus actividades
- 💬 **Citas Estoicas** - Se actualizan cada 30 segundos
- 📚 **Libro Diario** - Recomendación diferente cada día
- 💾 **Offline First** - Funciona sin conexión
- ⚡ **Ultra Rápida** - Optimizada para móviles
- 🎨 **Diseño Brutal** - Interfaz moderna y minimalista

## 📱 Instalación en Móvil

### iOS (iPhone/iPad):
1. Abre el sitio en **Safari**
2. Toca el botón de **Compartir** (cuadrado con flecha)
3. Desplázate y toca **"Añadir a pantalla de inicio"**
4. Toca **"Añadir"**
5. ¡Listo! La app aparecerá en tu pantalla de inicio

### Android:
1. Abre el sitio en **Chrome**
2. Toca los **3 puntos** (menú)
3. Selecciona **"Añadir a pantalla de inicio"** o **"Instalar app"**
4. Toca **"Instalar"**
5. ¡Listo! La app se instalará como una app nativa

### Desktop (Chrome/Edge):
1. Abre el sitio
2. Haz clic en el **ícono de instalación** (+) en la barra de direcciones
3. Haz clic en **"Instalar"**

## 🚀 Deploy en Vercel

1. Sube todos los archivos a tu repositorio de GitHub:
   ```bash
   git add .
   git commit -m "🚀 ZENTER PWA"
   git push
   ```

2. Ve a [vercel.com](https://vercel.com)
3. Importa tu repositorio
4. ¡Deploy automático! ✅

## 📁 Estructura de Archivos

```
zenter-app/
├── index.html           # Página principal
├── app.js              # Lógica de la app
├── manifest.json       # Configuración PWA
├── service-worker.js   # Service Worker (offline + notificaciones)
└── README.md          # Este archivo
```

## 🔧 Funcionalidades

### 🕒 Timeline de Actividades
- Agrega tareas con hora
- Se guardan automáticamente
- Persisten entre sesiones

### 💭 Citas Estoicas
- 15+ citas de Marcus Aurelius, Seneca y Epictetus
- Rotan automáticamente cada 30 segundos
- Animaciones suaves

### 📚 Libros Recomendados
- 7 libros estoicos diferentes
- Cambia cada día automáticamente
- Basado en el día del año

### 🔔 Notificaciones
- Solicita permisos automáticamente
- Recordatorios personalizados
- Notificación matutina (7:00 AM)

## 🛠️ Tecnologías

- **HTML5** - Estructura
- **CSS3** - Estilos modernos (Glassmorphism)
- **JavaScript** - Lógica vanilla (sin frameworks)
- **Service Worker** - Soporte offline
- **Web Push API** - Notificaciones
- **LocalStorage** - Persistencia de datos
- **PWA** - Instalación nativa

## 📱 Compatibilidad

- ✅ iOS 11.3+
- ✅ Android 5.0+
- ✅ Chrome 67+
- ✅ Safari 11.1+
- ✅ Edge 79+

## 🎨 Personalización

Para cambiar colores, edita las variables CSS en `index.html`:

```css
:root {
    --bg-primary: #000000;      /* Fondo principal */
    --bg-card: rgba(255, 255, 255, 0.03);  /* Fondo de tarjetas */
    --text-primary: #ffffff;    /* Texto principal */
    --text-secondary: #888888;  /* Texto secundario */
}
```

## 📝 Notas

- La app NO requiere base de datos
- Todos los datos se guardan en LocalStorage
- Las notificaciones requieren HTTPS (funciona en Vercel)
- Funciona 100% offline después de la primera carga

## 🐛 Troubleshooting

### La app no se instala en iOS
- Asegúrate de usar **Safari** (no Chrome)
- Verifica que el sitio esté en HTTPS

### Las notificaciones no funcionan
- Acepta los permisos cuando se soliciten
- Verifica que el sitio esté en HTTPS
- En iOS, las notificaciones web son limitadas

### Los datos no se guardan
- Verifica que LocalStorage esté habilitado
- No uses modo incógnito

## 📄 Licencia

MIT - Úsalo libremente

## 👨‍💻 Autor

Creado con ⚡ para productividad estoica

---

**¡Disfruta tu viaje estoico! 🏛️**