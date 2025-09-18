# Grupo Global Brands - Sistema de Correos

## Descripción
Sistema de formulario de contacto para Grupo Global Brands que permite enviar correos electrónicos a través de una API.

## Requisitos Previos
- Node.js (versión 14 o superior)
- npm (normalmente viene con Node.js)
- Cuenta de Gmail configurada con verificación en dos pasos

## Instalación

1. Clonar o descargar el repositorio
2. Instalar las dependencias:
```bash
npm install
```

## Configuración

1. Copiar el archivo `.env.example` a `.env`:
```bash
cp .env.example .env
```

2. Editar el archivo `.env` y reemplazar con tus valores:
```env
EMAIL_USER=tu_correo@gmail.com
EMAIL_PASS=tu_contraseña_de_aplicacion
COMPANY_EMAIL=contacto@grupoglobalbrands.com
```

### Configuración de Gmail
1. Habilitar la verificación en dos pasos en tu cuenta de Gmail
2. Generar una contraseña de aplicación:
   - Ir a la configuración de tu cuenta de Google
   - Seguridad → Verificación en dos pasos → Contraseñas de aplicaciones
   - Generar una nueva contraseña de aplicación
   - Usar esa contraseña en la variable `EMAIL_PASS`

## Ejecución Local

### Opción 1: Usando Vercel CLI (recomendado)
1. Instalar Vercel CLI globalmente:
```bash
npm install -g vercel
```

2. Iniciar sesión en Vercel:
```bash
vercel login
```

3. Ejecutar en modo desarrollo:
```bash
vercel dev
```

4. Abrir http://localhost:3000 en tu navegador

### Opción 2: Usando Node.js directamente
1. Instalar dependencias adicionales:
```bash
npm install micro cors
```

2. Agregar scripts al package.json:
```json
{
  "scripts": {
    "dev": "micro api/send-email.js",
    "start": "micro api/send-email.js"
  }
}

## Prueba del Sistema

### Verificar estado del servidor
Accede a http://localhost:3000/api/test para verificar que el servidor esté funcionando correctamente.

### Probar envío de correos
1. Abre http://localhost:3000/test-email.html en tu navegador
2. Verifica que el estado del servidor sea "✅ Servidor funcionando correctamente"
3. Completa el formulario de prueba y haz clic en "Enviar Prueba"
4. Deberías ver un mensaje de éxito si todo funciona correctamente

## Estructura del Proyecto
```
├── api/
│   ├── send-email.js      # Endpoint principal para enviar correos
│   └── test.js            # Endpoint de prueba
├── css/                   # Archivos de estilo
│   ├── components/        # Estilos por componente
│   └── animations/        # Animaciones CSS
├── js/                    # Archivos JavaScript del frontend
├── index.html             # Página principal del formulario
├── test-email.html        # Página de prueba de envío de correos
├── package.json           # Dependencias y scripts
├── vercel.json            # Configuración de Vercel
└── README.md              # Este archivo
```

## Personalización

### Modificar estilos
- Editar archivos en la carpeta `css/`
- Los colores de las notificaciones están en `css/components/notification.css`

### Modificar contenido
- Editar `index.html` para cambiar el contenido del formulario
- Modificar `js/form.js` para cambiar la lógica del frontend
- Editar `api/send-email.js` para cambiar la lógica del backend

## Solución de Problemas

### "Advertencia: Error al conectar con el servidor"
Este error aparece cuando:
1. El servidor no está ejecutándose
2. Las variables de entorno no están configuradas correctamente
3. Hay problemas de conexión a Internet

### "Error de autenticación"
Verifica que:
1. La variable `EMAIL_USER` contiene un correo Gmail válido
2. La variable `EMAIL_PASS` contiene una contraseña de aplicación (no la contraseña normal)
3. La verificación en dos pasos está habilitada en la cuenta

### Prueba de conexión
Puedes verificar que el servidor esté funcionando accediendo a:
http://localhost:3000/api/test

## Despliegue
El proyecto está configurado para desplegarse fácilmente en Vercel:
1. Crear una cuenta en [vercel.com](https://vercel.com)
2. Conectar tu repositorio de GitHub
3. Configurar las variables de entorno en el dashboard de Vercel
4. ¡Listo! Vercel se encargará del despliegue automático

## Soporte
Para soporte adicional, contacta al equipo de desarrollo de Grupo Global Brands.