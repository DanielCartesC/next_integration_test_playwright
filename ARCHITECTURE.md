# 🏗️ Arquitectura del Proyecto

## Diagrama de Capas

```
┌─────────────────────────────────────────────────────────────┐
│                     PRESENTATION LAYER                       │
│  ┌────────────────────────────────────────────────────┐     │
│  │  src/app/                                          │     │
│  │  ├── login/page.tsx    (Página de Login)          │     │
│  │  ├── page.tsx          (Página Home)              │     │
│  │  └── layout.tsx        (Layout Principal)         │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                   INFRASTRUCTURE LAYER                       │
│  ┌────────────────────────────────────────────────────┐     │
│  │  src/infrastructure/                               │     │
│  │  ├── services/                                     │     │
│  │  │   └── auth.service.impl.ts  (Lógica de Auth)  │     │
│  │  └── store/                                        │     │
│  │      └── auth.store.ts  (Estado Global - Zustand) │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                      DOMAIN LAYER                            │
│  ┌────────────────────────────────────────────────────┐     │
│  │  src/domain/                                       │     │
│  │  ├── models/                                       │     │
│  │  │   └── auth.models.ts  (Interfaces y Tipos)     │     │
│  │  └── services/                                     │     │
│  │      └── auth.service.interface.ts  (Contratos)   │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

## Flujo de Datos

```
┌──────────────┐
│   Usuario    │
│  (Browser)   │
└──────┬───────┘
       │
       │ Interacción
       ↓
┌──────────────────────────────────────┐
│     LoginPage Component              │
│  - Maneja UI                         │
│  - Captura eventos                   │
│  - Muestra errores                   │
└──────┬───────────────────────────────┘
       │
       │ useAuthStore()
       ↓
┌──────────────────────────────────────┐
│     AuthStore (Zustand)              │
│  - Estado global                     │
│  - Actions: login(), logout()        │
│  - Estado: user, token, isLoading    │
└──────┬───────────────────────────────┘
       │
       │ Llama al servicio
       ↓
┌──────────────────────────────────────┐
│   AuthServiceImpl                    │
│  - Lógica de negocio                 │
│  - Validación de credenciales        │
│  - Comunicación con API (simulada)   │
└──────┬───────────────────────────────┘
       │
       │ Devuelve AuthResponse
       ↓
┌──────────────────────────────────────┐
│     AuthStore                        │
│  - Actualiza estado                  │
│  - Guarda en localStorage            │
└──────┬───────────────────────────────┘
       │
       │ Trigger re-render
       ↓
┌──────────────────────────────────────┐
│     HomePage Component               │
│  - Muestra datos del usuario         │
│  - Protege ruta (auth required)      │
└──────────────────────────────────────┘
```

## Flujo de Testing

```
┌──────────────────────────────────────┐
│   login.spec.ts                      │
│  - Define escenarios de prueba       │
│  - Usa Page Objects                  │
│  - Hace assertions                   │
└──────┬───────────────────────────────┘
       │
       │ Usa
       ↓
┌──────────────────────────────────────┐
│   LoginPage (Page Object)            │
│  - Encapsula interacciones           │
│  - Métodos: login(), fillForm()      │
│  - Locators: emailInput, button      │
└──────┬───────────────────────────────┘
       │
       │ Interactúa con
       ↓
┌──────────────────────────────────────┐
│   Aplicación Real                    │
│  - Corriendo en localhost:3000       │
│  - Playwright controla el browser    │
└──────┬───────────────────────────────┘
       │
       │ Responde
       ↓
┌──────────────────────────────────────┐
│   HomePage (Page Object)             │
│  - Verifica navegación               │
│  - Valida elementos visibles         │
└──────┬───────────────────────────────┘
       │
       │ Reporta
       ↓
┌──────────────────────────────────────┐
│   Playwright Reporter                │
│  - Genera HTML report                │
│  - Screenshots y videos              │
│  - Traces interactivos               │
└──────────────────────────────────────┘
```

## Arquitectura de Testing

```
tests/
│
├── features/                  # Tests organizados por funcionalidad
│   ├── login/
│   │   └── login.spec.ts     # ← EJECUTA los tests
│   │       │
│   │       ├─→ Usa LoginPage
│   │       ├─→ Usa HomePage
│   │       └─→ Usa TestEnvironment
│   │
│   └── navigation/
│       └── navigation.spec.ts
│
├── pages/                     # Page Objects (Patrón de diseño)
│   ├── login.page.ts         # ← ENCAPSULA login page
│   │   │
│   │   ├── Locators: emailInput, passwordInput, loginButton
│   │   └── Methods: login(), verifyError(), navigate()
│   │
│   └── home.page.ts          # ← ENCAPSULA home page
│       │
│       ├── Locators: welcomeTitle, logoutButton
│       └── Methods: verifyPageIsVisible(), logout()
│
└── utils/                     # Utilidades compartidas
    ├── test-environment.ts   # ← CONFIGURA el entorno
    │   │
    │   ├── init(): Carga .env
    │   ├── getValidCredentials()
    │   └── cleanupAppState()
    │
    └── test-helpers.ts       # ← HELPERS generales
        │
        ├── measureTime()
        ├── logInfo()
        └── isUserAuthenticated()
```

## Ciclo de Vida de un Test

```
1. test.beforeAll()
   ↓
   TestEnvironment.init()
   - Carga variables de entorno
   - Valida configuración
   
2. test.beforeEach()
   ↓
   - Crea instancias de Page Objects
   - Limpia localStorage/sessionStorage
   - Navega a página inicial
   
3. Test Execution
   ↓
   Arrange:  Preparar datos y estado
   ↓
   Act:      Ejecutar acciones (login, click, etc.)
   ↓
   Assert:   Verificar resultados esperados
   
4. test.afterEach() [automático]
   ↓
   - Si falla: captura screenshot
   - Si falla: graba video
   - Si falla: genera trace
   
5. test.afterAll()
   ↓
   - Limpia recursos
   - Genera reporte final
```

## Comparación de Patrones

### ❌ Sin Page Objects (No recomendado)

```typescript
test('login', async ({ page }) => {
  await page.goto('/login');
  await page.getByTestId('email-input').fill('test@example.com');
  await page.getByTestId('password-input').fill('password');
  await page.getByTestId('login-button').click();
  await expect(page.getByTestId('home-page')).toBeVisible();
});
```

**Problemas:**
- Código repetitivo
- Difícil de mantener
- Selectores duplicados
- No reutilizable

### ✅ Con Page Objects (Recomendado)

```typescript
test('login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);
  
  await loginPage.navigate();
  await loginPage.login('test@example.com', 'password');
  await homePage.verifyPageIsVisible();
});
```

**Ventajas:**
- Código limpio y legible
- Fácil mantenimiento
- Reutilizable
- Cambios centralizados

## Flujo de Autenticación

```
┌─────────────┐
│  /login     │  Usuario NO autenticado
└──────┬──────┘
       │
       │ Submit credentials
       ↓
┌────────────────────────────┐
│  AuthStore.login()         │
│  ├─→ AuthService.login()   │
│  └─→ Valida credenciales   │
└──────┬─────────────────────┘
       │
       ├─→ SUCCESS
       │   ├─→ Guarda token en localStorage
       │   ├─→ Actualiza estado: isAuthenticated = true
       │   └─→ Redirige a /home
       │
       └─→ FAILURE
           ├─→ Actualiza estado: error = "mensaje"
           └─→ Muestra error en UI
```

## Protección de Rutas

```
Usuario intenta acceder a /home
       │
       ↓
┌─────────────────────────┐
│  useEffect en HomePage  │
└──────┬──────────────────┘
       │
       ↓
   ¿Token existe?
       │
       ├─→ SÍ: Muestra página
       │
       └─→ NO: router.push('/login')
```

## Estructura de Archivos Real

```
next-playwright-integration/
├── src/
│   ├── app/                    # Rutas y páginas
│   │   ├── login/
│   │   │   ├── page.tsx       ← Componente React
│   │   │   └── *.module.css   ← Estilos
│   │   ├── page.tsx           ← Home
│   │   ├── layout.tsx         ← Layout
│   │   └── globals.css        ← CSS global
│   │
│   ├── domain/                 # Lógica de negocio
│   │   ├── models/
│   │   │   └── auth.models.ts    ← Interfaces
│   │   └── services/
│   │       └── *.interface.ts    ← Contratos
│   │
│   └── infrastructure/         # Implementaciones
│       ├── services/
│       │   └── *.impl.ts         ← Lógica real
│       └── store/
│           └── *.store.ts        ← Estado (Zustand)
│
├── tests/                      # Suite de pruebas
│   ├── features/              ← Tests por funcionalidad
│   ├── pages/                 ← Page Objects
│   └── utils/                 ← Helpers
│
├── .env.local                 ← Variables de entorno
├── playwright.config.ts       ← Config de Playwright
├── next.config.js            ← Config de Next.js
└── package.json              ← Dependencias
```

## Tecnologías Utilizadas

```
┌──────────────────────────────────────┐
│  Frontend                            │
│  ├─ Next.js 14 (App Router)         │
│  ├─ React 18                         │
│  ├─ TypeScript 5                     │
│  └─ CSS Modules                      │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│  Estado                              │
│  └─ Zustand (Lightweight)            │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│  Testing                             │
│  ├─ Playwright                       │
│  ├─ Page Object Pattern              │
│  └─ TypeScript                       │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│  Herramientas                        │
│  ├─ ESLint                           │
│  ├─ dotenv                           │
│  └─ Node.js 18+                      │
└──────────────────────────────────────┘
```

---

Este documento proporciona una visión completa de cómo está estructurado el proyecto y cómo fluyen los datos a través de las diferentes capas. 🏗️
