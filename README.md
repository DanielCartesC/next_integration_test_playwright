# Next.js + Playwright: pruebas de integración

![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Playwright](https://img.shields.io/badge/Playwright-1.48-green?style=flat-square&logo=playwright)

Ejemplo práctico de una aplicación Next.js con pruebas de integración end-to-end usando Playwright y TypeScript. Incluye un flujo de autenticación simulado, Page Objects y una estructura por capas para explorar y adaptar.

> La autenticación y las credenciales de este repositorio son únicamente demostrativas. No uses este ejemplo como sistema de autenticación para una aplicación real.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación](#-instalación)
- [Configuración](#️-configuración)
- [Ejecución de la Aplicación](#-ejecución-de-la-aplicación)
- [Ejecución de Pruebas](#-ejecución-de-pruebas)
- [Arquitectura](#-arquitectura)
- [Guía de Testing](#-guía-de-testing)

## ✨ Características

- ✅ **Next.js 14** con App Router
- ✅ **TypeScript** para type safety
- ✅ **Arquitectura Limpia** (Domain, Infrastructure, Presentation)
- ✅ **Pruebas de Integración** con Playwright
- ✅ **Page Object Pattern** para tests mantenibles
- ✅ **Gestión de Estado** con Zustand
- ✅ **Sistema de Autenticación** simulado
- ✅ **Variables de Entorno** configurables
- ✅ **UI Responsiva** con CSS Modules

## 📁 Estructura del Proyecto

```
next-playwright-integration/
├── src/
│   ├── app/                          # App Router de Next.js
│   │   ├── login/                    # Página de login
│   │   │   ├── page.tsx              # Componente de login
│   │   │   └── login.module.css      # Estilos del login
│   │   ├── page.tsx                  # Página home
│   │   ├── layout.tsx                # Layout principal
│   │   └── globals.css               # Estilos globales
│   │
│   ├── domain/                       # Capa de dominio
│   │   ├── models/                   # Modelos de datos
│   │   │   └── auth.models.ts        # Modelos de autenticación
│   │   └── services/                 # Interfaces de servicios
│   │       └── auth.service.interface.ts
│   │
│   └── infrastructure/               # Capa de infraestructura
│       ├── services/                 # Implementaciones de servicios
│       │   └── auth.service.impl.ts  # Servicio de autenticación
│       └── store/                    # Estado global
│           └── auth.store.ts         # Store de autenticación (Zustand)
│
├── tests/                            # Suite de pruebas
│   ├── features/                     # Pruebas por característica
│   │   ├── login/                    # Tests de login
│   │   │   └── login.spec.ts
│   │   └── navigation/               # Tests de navegación
│   │       └── navigation.spec.ts
│   │
│   ├── pages/                        # Page Objects
│   │   ├── login.page.ts             # Page Object del login
│   │   └── home.page.ts              # Page Object del home
│   │
│   └── utils/                        # Utilidades de testing
│       ├── test-environment.ts       # Configuración del entorno
│       └── test-helpers.ts           # Funciones helper
│
├── .env.example                      # Ejemplo de variables
├── playwright.config.ts              # Configuración de Playwright
├── next.config.js                    # Configuración de Next.js
├── tsconfig.json                     # Configuración de TypeScript
└── package.json                      # Dependencias y scripts

```

## 🔧 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** 18.x o superior
- **npm** o **yarn** o **pnpm**
- **Git** (opcional)

Verifica las instalaciones:

```powershell
node --version  # Debe ser v18+
npm --version
```

## 📦 Instalación

### Paso 1: Clonar el repositorio

```powershell
git clone https://github.com/DanielCartesC/next-playwright-integration.git
cd next-playwright-integration
```

### Paso 2: Instalar Dependencias

```powershell
npm install
```

Esto instalará todas las dependencias necesarias:
- Next.js y React
- TypeScript
- Playwright (para pruebas)
- Zustand (para manejo de estado)

### Paso 3: Instalar Chromium para Playwright

```powershell
npx playwright install chromium
```

La configuración de este proyecto ejecuta las pruebas en Chromium.

### Paso 4: Crear el archivo de entorno local

```powershell
Copy-Item .env.example .env.local
```

## ⚙️ Configuración

### Variables de Entorno

El archivo `.env.local` se crea a partir de `.env.example`. Los valores incluidos son de demostración y puedes modificarlos para tus pruebas locales:

```env
# API Configuration
NEXT_PUBLIC_API_URL=https://api.example.com

# Credenciales locales para la autenticación simulada
TEST_USER_EMAIL=test.user@example.com
TEST_USER_PASSWORD=TestPassword123

# Invalid Credentials for Testing
TEST_INVALID_EMAIL=invalid@example.com
TEST_INVALID_PASSWORD=wrongpassword
```

No introduzcas credenciales reales en este ejemplo. La autenticación es local y simulada; no hay una API de autenticación real.

## 🚀 Ejecución de la Aplicación

### Modo Desarrollo

```powershell
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

### Credenciales de Prueba

- **Email:** `test.user@example.com`
- **Password:** `TestPassword123`

### Modo Producción

```powershell
npm run build
npm start
```

## 🧪 Ejecución de Pruebas

### Ejecutar Todas las Pruebas

```powershell
npm test
```

### Ejecutar Pruebas con UI Interactiva

```powershell
npm run test:ui
```

Este comando abre una interfaz gráfica donde puedes ver y ejecutar pruebas individualmente.

### Ejecutar Pruebas con Navegador Visible

```powershell
npm run test:headed
```

Útil para debugging - puedes ver las acciones del navegador en tiempo real.

### Ejecutar Solo las Pruebas de Login

```powershell
npm run test:login
```

### Ver el Reporte HTML

Después de ejecutar las pruebas:

```powershell
npx playwright show-report
```

## 🏗️ Arquitectura

### Capas del Proyecto

```
┌─────────────────────────────────────┐
│        Presentation Layer           │
│    (Pages, Components, UI)          │
├─────────────────────────────────────┤
│      Infrastructure Layer           │
│   (Services, Store, External APIs)  │
├─────────────────────────────────────┤
│         Domain Layer                │
│   (Models, Interfaces, Business)    │
└─────────────────────────────────────┘
```

### Principios Aplicados

1. **Separation of Concerns**: Cada capa tiene responsabilidades claras
2. **Dependency Inversion**: Las capas superiores no dependen de las inferiores
3. **Single Responsibility**: Cada clase/función tiene un único propósito
4. **DRY (Don't Repeat Yourself)**: Código reutilizable y mantenible

## 📚 Guía de Testing

### Estructura de Tests

Cada flujo de prueba sigue esta estructura:

```typescript
test.describe('Nombre del Flujo', () => {
  // Inicialización antes de todas las pruebas
  test.beforeAll(async () => {
    await TestEnvironment.init();
  });

  // Setup antes de cada prueba
  test.beforeEach(async ({ page }) => {
    // Limpiar estado
    await TestEnvironment.cleanupAppState(page);
  });

  // Casos de prueba individuales
  test('descripción del test', async ({ page }) => {
    // Arrange (Preparar)
    // Act (Actuar)
    // Assert (Verificar)
  });
});
```

### Page Object Pattern

Los Page Objects encapsulan las interacciones con las páginas:

```typescript
export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByTestId('email-input');
    this.loginButton = page.getByTestId('login-button');
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillLoginForm(email, password);
    await this.clickLoginButton();
  }
}
```

### Casos de Prueba Implementados

1. ✅ **Login exitoso**: Credenciales válidas → Redirección a home
2. ✅ **Login fallido**: Credenciales inválidas → Mensaje de error
3. ✅ **Validación de formulario**: Botón deshabilitado sin datos
4. ✅ **Flujo completo**: Login fallido → Login exitoso → Logout
5. ✅ **Persistencia de sesión**: Reload mantiene autenticación
6. ✅ **Protección de rutas**: Redirección automática según estado

### Vinculación de Tests con Elementos

Los tests identifican elementos usando `data-testid`:

**En el componente:**
```tsx
<input
  data-testid="email-input"
  type="email"
  value={email}
/>
```

**En el test:**
```typescript
const emailInput = page.getByTestId('email-input');
await emailInput.fill('test@example.com');
```

### Buenas Prácticas

✅ **DO:**
- Usa Page Objects para encapsular interacciones
- Usa data-testid para identificadores estables
- Limpia el estado antes de cada test
- Mide tiempos de ejecución importantes
- Escribe tests descriptivos y legibles

❌ **DON'T:**
- No uses selectores CSS frágiles
- No hagas tests dependientes entre sí
- No uses timeouts arbitrarios sin justificación
- No dejes código de debug en producción

## 🔍 Ejemplos de Uso

### Agregar un Nuevo Test

1. Crea un nuevo archivo en `tests/features/`:

```typescript
// tests/features/profile/profile.spec.ts
import { test } from '@playwright/test';
import { TestEnvironment } from '../../utils/test-environment';

test.describe('Profile Tests', () => {
  test.beforeAll(async () => {
    await TestEnvironment.init();
  });

  test('should update user profile', async ({ page }) => {
    // Tu test aquí
  });
});
```

2. Ejecuta el nuevo test:

```powershell
npx playwright test tests/features/profile/profile.spec.ts
```

### Agregar un Nuevo Page Object

```typescript
// tests/pages/profile.page.ts
import { Page, Locator } from '@playwright/test';

export class ProfilePage {
  readonly page: Page;
  readonly nameInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByTestId('name-input');
  }

  async updateName(name: string): Promise<void> {
    await this.nameInput.fill(name);
  }
}
```

## 📊 Reportes y Debugging

### Ver Trace de una Prueba Fallida

```powershell
npx playwright show-trace test-results/.../trace.zip
```

### Generar Screenshots

Los screenshots se guardan automáticamente en caso de fallo en:
```
test-results/screenshots/
```

### Modo Debug

```powershell
npx playwright test --debug
```

Esto abre el Playwright Inspector para debugging paso a paso.

## 🤝 Contribuir

1. Crea una rama para tu feature: `git checkout -b feature/nueva-funcionalidad`
2. Escribe tests para tu código
3. Asegúrate de que todos los tests pasen: `npm test`
4. Commit tus cambios: `git commit -m "Agregar nueva funcionalidad"`
5. Push a la rama: `git push origin feature/nueva-funcionalidad`

## 📝 Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Construye la aplicación para producción |
| `npm start` | Inicia el servidor de producción |
| `npm test` | Ejecuta todas las pruebas |
| `npm run test:ui` | Abre la UI interactiva de Playwright |
| `npm run test:headed` | Ejecuta tests con navegador visible |
| `npm run test:login` | Ejecuta solo tests de login |

## 🐛 Troubleshooting

### Error: "Cannot find module"

```powershell
rm -rf node_modules
npm install
```

### Playwright no encuentra navegadores

```powershell
npx playwright install --with-deps
```

### Puerto 3000 en uso

```powershell
# En el archivo next.config.js, cambia el puerto
# O mata el proceso:
npx kill-port 3000
```

## 📄 Licencia

Distribuido bajo la licencia MIT. Consulta el archivo [LICENSE](LICENSE) para ver el texto completo. El software se ofrece "tal cual", sin garantías ni responsabilidad por daños, según los términos de esa licencia.

---

Desarrollado con Next.js, TypeScript y Playwright.
