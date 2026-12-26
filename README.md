# DailyFlow 

**Aplicación móvil para la organización y gestión de tareas diarias.**

DailyFlow es una aplicación desarrollada con Ionic React y Capacitor que permite administrar actividades cotidianas mediante una interfaz intuitiva y adaptable a dispositivos móviles.

##  Funcionalidades

- Crear, editar y gestionar tareas.
- Marcar tareas como completadas.
- Agregar descripciones a las actividades.
- Capturar fotografías mediante la cámara.
- Registrar ubicaciones mediante GPS.
- Almacenar información localmente.
- Autenticación de usuarios con Firebase.
- Sincronización de información mediante Cloud Firestore.

##  Tecnologías utilizadas

- React
- Ionic Framework
- TypeScript
- Capacitor
- Firebase Authentication
- Cloud Firestore
- HTML5 y CSS3
- Vitest

##  Requisitos previos

Antes de instalar el proyecto necesitas:

- Node.js
- npm
- Git
- Android Studio (para ejecutar la versión Android).

##  Instalación

**1. Clonar el repositorio**

```bash
git clone https://github.com/TU-USUARIO/DailyFlow.git
```

**2. Ingresar al directorio**

```bash
cd DailyFlow
```

**3. Instalar dependencias**

```bash
npm install
```

**4. Configurar Firebase**

Para utilizar la autenticación y sincronización, configura las credenciales de tu propio proyecto Firebase de acuerdo con la configuración utilizada en el código fuente.

No publiques claves privadas, tokens ni archivos con credenciales sensibles.

**5. Ejecutar la aplicación**

```bash
npx ionic serve
```

La aplicación estará disponible en el navegador mediante la dirección local indicada por Ionic.

##  Ejecución en Android

Para sincronizar el proyecto con Android:

```bash
npx cap sync android
```

Abrir Android Studio:

```bash
npx cap open android
```

Desde Android Studio puedes seleccionar un emulador o dispositivo compatible y ejecutar la aplicación.

## 🏗️ Compilación

Para comprobar la compilación del proyecto:

```bash
npm run build
```

##  Objetivo del proyecto

DailyFlow busca facilitar la organización personal mediante herramientas digitales que integran gestión de actividades, funcionalidades nativas del dispositivo móvil y servicios de almacenamiento y autenticación.



**DailyFlow – Organiza tu día, alcanza tus objetivos.**