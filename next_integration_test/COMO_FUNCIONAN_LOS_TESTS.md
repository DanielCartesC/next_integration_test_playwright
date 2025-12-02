# 🔗 Cómo Funcionan los Tests de Integración

## 📚 Tabla de Contenidos
- [Introducción](#introducción)
- [El Vínculo entre Tests y la Aplicación Real](#el-vínculo-entre-tests-y-la-aplicación-real)
- [Ejemplo Práctico Paso a Paso](#ejemplo-práctico-paso-a-paso)
- [Los 3 Componentes Clave](#los-3-componentes-clave)
- [Diagrama de Flujo Completo](#diagrama-de-flujo-completo)
- [Preguntas Frecuentes](#preguntas-frecuentes)

---

## 🎯 Introducción

Los **tests de integración** simulan a un usuario real usando tu aplicación. Playwright controla un navegador verdadero (Chrome) y hace exactamente lo que haría una persona: escribir, hacer clic, navegar, etc.

**La pregunta clave:** ¿Cómo sabe el test DÓNDE hacer clic o escribir?

**La respuesta:** A través de `data-testid` - identificadores especiales que ponemos en los elementos HTML.

---

## 🔗 El Vínculo entre Tests y la Aplicación Real

### **1️⃣ En el Código de la Aplicación (React/Next.js)**

Agregamos `data-testid` a los elementos que queremos probar:

**Archivo:** `src/app/login/page.tsx`

```tsx
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <form>
      {/* 👇 AQUÍ está el identificador para el test */}
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        data-testid="email-input"  // ← El test lo encuentra con esto
      />

      {/* 👇 AQUÍ está el identificador para el test */}
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        data-testid="password-input"  // ← El test lo encuentra con esto
      />

      {/* 👇 AQUÍ está el identificador para el test */}
      <button 
        type="submit"
        data-testid="login-button"  // ← El test lo encuentra con esto
      >
        Iniciar Sesión
      </button>

      {/* 👇 AQUÍ está el identificador para el error */}
      {error && (
        <div data-testid="error-message">  // ← El test lo encuentra con esto
          {error}
        </div>
      )}
    </form>
  );
}
```

**🔑 Puntos Clave:**
- `data-testid` es un atributo HTML estándar
- No afecta el funcionamiento ni el diseño de la página
- Es invisible para el usuario final
- Es la "etiqueta" que el test usa para encontrar elementos

---

### **2️⃣ En el Código del Test (Playwright)**

El test usa esos `data-testid` para interactuar con la página:

**Archivo:** `tests/features/login/login.spec.ts`

```typescript
test('Login exitoso', async ({ page }) => {
  // 1️⃣ Navegar a la página de login
  await page.goto('http://localhost:3000/login');
  
  // 2️⃣ BUSCAR el input de email usando su data-testid
  //    y ESCRIBIR en él
  await page.fill('[data-testid="email-input"]', 'test.user@example.com');
  //                  ↑ Selector CSS que busca el data-testid
  
  // 3️⃣ BUSCAR el input de password y ESCRIBIR en él
  await page.fill('[data-testid="password-input"]', 'TestPassword123');
  
  // 4️⃣ BUSCAR el botón de login y HACER CLIC
  await page.click('[data-testid="login-button"]');
  
  // 5️⃣ ESPERAR a que aparezca la página home
  await page.waitForURL('**/home');
  
  // 6️⃣ VERIFICAR que el mensaje de error NO aparece
  const errorMessage = page.locator('[data-testid="error-message"]');
  await expect(errorMessage).not.toBeVisible();
});
```

**🔑 Puntos Clave:**
- `[data-testid="nombre"]` es un selector CSS
- `page.fill()` simula escribir en un input
- `page.click()` simula hacer clic en un botón
- `page.locator()` encuentra un elemento en la página

---

## 🎬 Ejemplo Práctico Paso a Paso

Veamos qué pasa EXACTAMENTE cuando ejecutas un test:

### **Escenario: Test de Login Exitoso**

```typescript
test('Login exitoso', async ({ page }) => {
  // PASO 1: Navegar a la página
  await page.goto('http://localhost:3000/login');
```

**¿Qué pasa?**
```
┌──────────────────────────────────────────┐
│ Playwright abre un navegador Chromium   │
│ Va a: http://localhost:3000/login       │
└──────────────┬───────────────────────────┘
               │
               ↓
┌──────────────────────────────────────────┐
│ Next.js renderiza la página login       │
│ Genera el HTML con todos los elementos  │
└──────────────┬───────────────────────────┘
               │
               ↓
┌──────────────────────────────────────────┐
│ El navegador muestra la página          │
│ HTML cargado con data-testid            │
└──────────────────────────────────────────┘
```

---

```typescript
  // PASO 2: Escribir el email
  await page.fill('[data-testid="email-input"]', 'test.user@example.com');
```

**¿Qué pasa internamente?**

1. **Playwright busca en el DOM:**
   ```html
   <!-- Busca un elemento que tenga data-testid="email-input" -->
   <input data-testid="email-input" type="email" />
   ```

2. **Simula eventos reales del navegador:**
   - Hace clic en el input (evento `focus`)
   - Escribe letra por letra (eventos `keydown`, `keypress`, `keyup`)
   - Actualiza el valor (evento `input`)
   - Notifica el cambio (evento `change`)

3. **React recibe los eventos:**
   ```tsx
   const [email, setEmail] = useState('');
   
   <input
     value={email}
     onChange={(e) => setEmail(e.target.value)}  // ← SE EJECUTA
     data-testid="email-input"
   />
   ```

4. **El estado de React se actualiza:**
   ```typescript
   email = 'test.user@example.com'  // ✅ Guardado en el estado
   ```

---

```typescript
  // PASO 3: Hacer clic en el botón
  await page.click('[data-testid="login-button"]');
```

**¿Qué pasa?**

1. **Playwright busca el botón:**
   ```html
   <button data-testid="login-button">Iniciar Sesión</button>
   ```

2. **Simula un clic real:**
   - Eventos: `mousedown` → `mouseup` → `click`

3. **React ejecuta el onClick:**
   ```tsx
   <button onClick={handleSubmit} data-testid="login-button">
     Iniciar Sesión
   </button>
   ```

4. **Se ejecuta la función handleSubmit:**
   ```typescript
   const handleSubmit = async (e) => {
     e.preventDefault();
     await login({ email, password });  // ← Llama al servicio de autenticación
   };
   ```

5. **El servicio procesa el login:**
   ```typescript
   // auth.service.impl.ts
   async login(credentials) {
     // Simula delay de red
     await new Promise(resolve => setTimeout(resolve, 1000));
     
     // Valida credenciales
     if (email === 'test.user@example.com' && password === 'TestPassword123') {
       return {
         success: true,
         token: 'mock-jwt-token-123456',
         user: { name: 'Usuario de Prueba', email: 'test.user@example.com' }
       };
     }
   }
   ```

6. **Se guarda el token:**
   ```typescript
   localStorage.setItem('auth_token', 'mock-jwt-token-123456');
   localStorage.setItem('user', JSON.stringify(user));
   ```

7. **Se navega a home:**
   ```typescript
   router.replace('/');  // Next.js navega a la página home
   ```

---

```typescript
  // PASO 4: Verificar que llegamos a home
  await page.waitForURL('**/home');
  
  // PASO 5: Verificar que el usuario está visible
  const homePage = page.locator('[data-testid="home-page"]');
  await expect(homePage).toBeVisible();
```

**¿Qué pasa?**

1. **Playwright espera el cambio de URL:**
   - De: `http://localhost:3000/login`
   - A: `http://localhost:3000/` (que es home)

2. **Busca el elemento de la página home:**
   ```tsx
   // src/app/page.tsx
   <div data-testid="home-page">
     <h1>Bienvenido</h1>
   </div>
   ```

3. **Verifica que está visible:**
   ```typescript
   expect(homePage).toBeVisible();  // ✅ Test PASA
   ```

---

## 🧩 Los 3 Componentes Clave

### **1. La Aplicación Real (Next.js + React)**

```
📁 src/app/login/page.tsx
   └── Contiene los elementos con data-testid
   └── Maneja el estado (useState)
   └── Ejecuta lógica de negocio (login, validación)
```

### **2. Los Tests (Playwright)**

```
📁 tests/features/login/login.spec.ts
   └── Controla el navegador
   └── Busca elementos por data-testid
   └── Simula acciones del usuario
   └── Verifica resultados (expect)
```

### **3. El Puente (data-testid)**

```
Aplicación Real          Tests
     ↓                      ↓
data-testid="email"  →  [data-testid="email"]
     ↓                      ↓
  Elemento HTML      ←   Playwright lo encuentra
```

---

## 📊 Diagrama de Flujo Completo

```
┌─────────────────────────────────────────────────────────────┐
│ 1. EJECUTAS: npm run test:headed                            │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. Playwright abre un navegador Chromium REAL               │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. Test ejecuta: page.goto('http://localhost:3000/login')  │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. Next.js renderiza src/app/login/page.tsx                │
│    Genera HTML con los data-testid                          │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. HTML mostrado en el navegador:                           │
│    <input data-testid="email-input" />                      │
│    <input data-testid="password-input" />                   │
│    <button data-testid="login-button" />                    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 6. Test ejecuta:                                            │
│    page.fill('[data-testid="email-input"]', 'test@...')    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 7. Playwright busca en el DOM el elemento con ese testid   │
│    Encuentra: <input data-testid="email-input" />          │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 8. Playwright simula escribir en ese input                 │
│    - Hace foco en el elemento                               │
│    - Escribe letra por letra                                │
│    - Dispara eventos onChange                               │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 9. React actualiza el estado:                              │
│    setEmail('test@example.com')                             │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 10. Test ejecuta:                                           │
│     page.click('[data-testid="login-button"]')             │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 11. React ejecuta handleSubmit()                           │
│     → Llama a login() del store Zustand                    │
│     → Llama al auth.service.impl.ts                        │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 12. Servicio valida credenciales                           │
│     → Retorna token + usuario                              │
│     → Guarda en localStorage                               │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 13. Next.js navega a: router.replace('/')                  │
│     URL cambia a: http://localhost:3000/                   │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 14. Test detecta el cambio de URL                          │
│     page.waitForURL('**/home') → ✅ Cumplido               │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 15. Test verifica: expect(homePage).toBeVisible()          │
│     Busca: [data-testid="home-page"]                       │
│     Encuentra el elemento → ✅ Visible                      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│ 16. ✅ TEST EXITOSO - Todos los pasos pasaron               │
└─────────────────────────────────────────────────────────────┘
```

---

## ❓ Preguntas Frecuentes

### **¿Por qué usar `data-testid` en lugar de clases CSS o IDs?**

**✅ BIEN: data-testid**
```tsx
<button data-testid="login-button" className="btn-primary">
  Login
</button>
```
- No cambia si modificas estilos
- Explícitamente para testing
- Fácil de buscar y entender

**❌ MAL: Usar clases CSS**
```tsx
<button className="btn-primary">Login</button>
```
- Si cambias estilos, el test falla
- No es semántico (las clases son para estilos)

---

### **¿El test usa la aplicación real o es una simulación?**

**Usa la aplicación 100% REAL:**
- Servidor Next.js corriendo en `localhost:3000`
- Base de código real (`src/app/`)
- Navegador real (Chromium)
- Todo funciona exactamente igual que en producción

**La única diferencia:**
- Las credenciales son de prueba (`.env.local`)
- El servicio de auth es mock (no llama a API real)

---

### **¿Qué pasa si cambio el nombre de un `data-testid`?**

Si cambias:
```tsx
// Antes
<input data-testid="email-input" />

// Después
<input data-testid="user-email-field" />
```

El test fallará:
```typescript
await page.fill('[data-testid="email-input"]', ...);  // ❌ No lo encuentra
```

Debes actualizar el test también:
```typescript
await page.fill('[data-testid="user-email-field"]', ...);  // ✅ Funciona
```

---

### **¿Puedo ver qué está haciendo el test en tiempo real?**

¡Sí! Usa estos comandos:

```powershell
# Ver el navegador mientras corre (más lento para ver mejor)
npm run test:headed

# Modo debug con control total
npx playwright test --debug

# Interfaz gráfica interactiva
npm run test:ui
```

---

### **¿Cómo agrego tests a un nuevo componente?**

**Paso 1:** Agregar `data-testid` al componente
```tsx
// src/app/profile/page.tsx
<div data-testid="profile-page">
  <input data-testid="name-input" />
  <button data-testid="save-button">Guardar</button>
</div>
```

**Paso 2:** Crear Page Object
```typescript
// tests/pages/profile.page.ts
export class ProfilePage {
  constructor(private page: Page) {}
  
  async fillName(name: string) {
    await this.page.fill('[data-testid="name-input"]', name);
  }
  
  async clickSave() {
    await this.page.click('[data-testid="save-button"]');
  }
}
```

**Paso 3:** Crear el test
```typescript
// tests/features/profile/profile.spec.ts
test('debe guardar el perfil', async ({ page }) => {
  const profilePage = new ProfilePage(page);
  await page.goto('/profile');
  
  await profilePage.fillName('Juan Pérez');
  await profilePage.clickSave();
  
  // Verificar que se guardó
  await expect(page.locator('text=Perfil guardado')).toBeVisible();
});
```

---

## 🎓 Resumen Final

**El vínculo relacional funciona así:**

1. **Aplicación Real** → Tiene elementos con `data-testid="nombre"`
2. **Test** → Busca esos elementos con `[data-testid="nombre"]`
3. **Playwright** → Controla el navegador y simula acciones reales
4. **Resultado** → El test verifica que todo funciona correctamente

**Es como tener un robot que:**
- 👀 Ve tu aplicación como un usuario real
- 🖱️ Hace clic donde le indicas
- ⌨️ Escribe lo que le pides
- ✅ Verifica que todo salió bien

---

## 📚 Recursos Adicionales

- **Playwright Docs:** https://playwright.dev/
- **Selectores CSS:** https://developer.mozilla.org/es/docs/Web/CSS/CSS_Selectors
- **data-* attributes:** https://developer.mozilla.org/es/docs/Learn/HTML/Howto/Use_data_attributes

---

¿Tienes más preguntas? Revisa los otros archivos de documentación:
- `README.md` - Introducción general
- `QUICK_START.md` - Comandos rápidos
- `TESTING_GUIDE.md` - Guía completa de testing
- `ARCHITECTURE.md` - Arquitectura del proyecto
