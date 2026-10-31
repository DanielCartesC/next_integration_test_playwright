# Instalación

## Requisitos

- Node.js 18.17 o superior
- npm

Comprueba que están disponibles:

```powershell
node --version
npm --version
```

## Preparar el proyecto

Desde la carpeta del repositorio, instala las dependencias y el navegador configurado para las pruebas:

```powershell
npm ci
npx playwright install chromium
Copy-Item .env.example .env.local
```

`npm ci` instala las versiones fijadas en `package-lock.json`. El archivo `.env.local` contiene únicamente valores de demostración; no agregues secretos ni credenciales reales.

## Ejecutar

```powershell
npm run dev
```

En otra terminal, ejecuta las pruebas:

```powershell
npm test
```

Playwright inicia la aplicación automáticamente al ejecutar la suite. También puedes iniciar la interfaz interactiva con `npm run test:ui`.

## Documentación relacionada

- [README](README.md): descripción del proyecto, estructura y comandos
- [EJECUTAR_TESTS.md](EJECUTAR_TESTS.md): opciones para ejecutar y depurar pruebas
- [QUICK_START.md](QUICK_START.md): referencia rápida de comandos
