# Inicio rápido

## Instalación Express (5 minutos)

```powershell
# 1. Clonar el repositorio (omítelo si ya estás en la carpeta)
git clone https://github.com/DanielCartesC/next-playwright-integration.git
cd next-playwright-integration

# 2. Instalar dependencias
npm install

# 3. Instalar Chromium y crear el entorno local
npx playwright install chromium
Copy-Item .env.example .env.local

# 4. Ejecutar las pruebas (Playwright inicia Next.js automáticamente)
npm test
```

## Comandos Más Usados

### Desarrollo
```powershell
npm run dev          # Inicia servidor en http://localhost:3000
npm run build        # Compila para producción
npm start            # Inicia servidor de producción
```

### Testing
```powershell
npm test                # Ejecuta todos los tests
npm run test:ui         # UI interactiva de Playwright
npm run test:headed     # Tests con navegador visible
npm run test:login      # Solo tests de login
```

### Debugging
```powershell
npx playwright test --debug                    # Modo debug interactivo
npx playwright show-report                     # Ver reporte HTML
npx playwright show-trace test-results/.../trace.zip
```

## Credenciales de demostración

La autenticación es simulada y solo sirve para este ejemplo. Los valores se configuran en `.env.local`, creado desde `.env.example`.

**Usuario válido:**
- Email: `test.user@example.com`
- Password: `TestPassword123`

**Usuario inválido:**
- Email: `invalid@example.com`
- Password: `wrongpassword`

## Estructura de Archivos Importantes

```
📁 Desarrollo:
  src/app/login/page.tsx         → Página de login
  src/app/page.tsx               → Página home
  src/infrastructure/store/      → Estado global (Zustand)
  src/domain/models/             → Modelos de datos

📁 Testing:
  tests/features/login/          → Tests de login
  tests/pages/                   → Page Objects
  tests/utils/                   → Utilidades de testing
  playwright.config.ts           → Configuración de Playwright

📁 Configuración:
  .env.local                     → Variables de entorno
  package.json                   → Dependencias y scripts
```

## Primeros Pasos para Aprender

### 1. Explorar la Aplicación
```powershell
npm run dev
# Visita: http://localhost:3000
# Prueba login con las credenciales de arriba
```

### 2. Ver Tests en Acción
```powershell
npm run test:ui
# Selecciona: login.spec.ts
# Click en el test para ver la ejecución
```

### 3. Modificar un Test
Edita: `tests/features/login/login.spec.ts`
```typescript
test('mi nuevo test', async ({ page }) => {
  // Aquí va tu test
});
```

### 4. Agregar un Nuevo Componente con Test
1. Crea el componente en `src/app/`
2. Agrega `data-testid` a los elementos
3. Crea Page Object en `tests/pages/`
4. Escribe el test en `tests/features/`

## Troubleshooting Rápido

### Error: Puerto 3000 en uso
```powershell
npx kill-port 3000
```

### Error: Navegadores no instalados
```powershell
npx playwright install --with-deps
```

### Limpiar y reinstalar en PowerShell
```powershell
Remove-Item -Recurse -Force node_modules, .next
npm install
```

### Ver logs detallados
```powershell
$env:DEBUG = 'pw:api'
npm test
```

## Atajos de Teclado en Test UI

- `Space` - Pausar/reanudar
- `F10` - Siguiente paso
- `F5` - Continuar
- `Shift+F5` - Detener

## Archivos que Puedes Modificar

✅ **Seguro modificar:**
- `src/app/**/*.tsx` - Componentes y páginas
- `src/app/**/*.css` - Estilos
- `tests/**/*.spec.ts` - Tests
- `tests/pages/*.ts` - Page Objects
- `.env.local` - Variables de entorno

⚠️ **Modificar con cuidado:**
- `playwright.config.ts` - Configuración de tests
- `next.config.js` - Configuración de Next.js
- `package.json` - Dependencias

## Recursos Adicionales

- **Playwright Docs:** https://playwright.dev/
- **Next.js Docs:** https://nextjs.org/docs
- **TypeScript Docs:** https://www.typescriptlang.org/docs/

## Comandos para CI/CD

```powershell
# Pipeline completo
npm ci                          # Install (CI mode)
npm run build                   # Build
npm test                        # Test
```

## Tips de Productividad

1. **Usa test.only() para ejecutar un solo test**
   ```typescript
   test.only('este test', async ({ page }) => {
     // Solo este test se ejecutará
   });
   ```

2. **Usa test.skip() para saltar tests**
   ```typescript
   test.skip('este test', async ({ page }) => {
     // Este test no se ejecutará
   });
   ```

3. **Genera tests automáticamente**
   ```powershell
   npx playwright codegen localhost:3000
   ```

4. **Ver en qué línea falla un test**
   Los reportes muestran la línea exacta con stack trace

---

Consulta [INSTALACION.md](INSTALACION.md) para más detalles.
