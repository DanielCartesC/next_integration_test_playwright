# 🚀 Guía Rápida - Ejecutar Tests Paso a Paso

## ⚡ Inicio Rápido (2 Pasos)

### **Paso 1: Iniciar el Servidor** 🖥️

Abre una terminal y ejecuta:

```powershell
npm run dev
```

**✅ Verás esto:**
```
▲ Next.js 14.2.18
- Local:        http://localhost:3000
✓ Ready in 2.8s
```

**⚠️ IMPORTANTE:** Deja esta terminal abierta. El servidor debe estar corriendo.

---

### **Paso 2: Ejecutar los Tests** 🧪

Abre una **NUEVA terminal** (sin cerrar la anterior) y ejecuta:

```powershell
npm run test:headed
```

**✅ Verás:** 
- Se abre un navegador Chrome
- Los tests se ejecutan automáticamente
- Puedes ver cada acción en tiempo real

---

## 📋 Comandos Disponibles

### **Iniciar el Servidor**

```powershell
npm run dev
```
- Inicia Next.js en `http://localhost:3000`
- Necesario antes de ejecutar cualquier test
- Mantén esta terminal abierta

---

### **Ejecutar Tests (3 Opciones)**

#### **Opción 1: Ver el Navegador en Acción** 👀 (Recomendado)
```powershell
npm run test:headed
```
- Abre el navegador visible
- Ves todo lo que hace el test
- Más lento pero educativo

#### **Opción 2: Modo Rápido (Sin Navegador)** ⚡
```powershell
npm test
```
- Ejecuta tests en segundo plano
- Más rápido (headless mode)
- Ideal para verificación rápida

#### **Opción 3: Interfaz Interactiva** 🎮
```powershell
npm run test:ui
```
- Interfaz gráfica de Playwright
- Selecciona qué tests ejecutar
- Puedes pausar y hacer debug

---

## 🎯 Flujo Completo Detallado

### **1️⃣ Abrir Primera Terminal**

```powershell
# Navegar al proyecto
cd c:\Workspace\otros\next_integration_test

# Iniciar servidor
npm run dev
```

**Espera a ver:**
```
✓ Ready in 2.8s
```

---

### **2️⃣ Abrir Segunda Terminal**

En VS Code:
- Presiona: `Ctrl + Shift + ñ`
- O desde el menú: Terminal → Nueva Terminal

```powershell
# Ya estás en el directorio correcto
# Ejecutar tests con navegador visible
npm run test:headed
```

---

### **3️⃣ Observar los Tests**

**Test 1: Login Fallido** ❌
1. Escribe email incorrecto
2. Escribe contraseña incorrecta
3. Click en login
4. Aparece mensaje de error
5. ✅ Test pasa

**Test 2: Login Exitoso** ✅
1. Escribe email correcto
2. Escribe contraseña correcta
3. Click en login
4. Navega a home
5. Muestra info del usuario
6. ✅ Test pasa

---

### **4️⃣ Revisar Resultados**

En la terminal verás:

```
Running 2 tests using 1 worker

✓  1 [chromium] › login.spec.ts:46:7 › Test 1: Login INCORRECTAS (4.2s)
✓  2 [chromium] › login.spec.ts:84:7 › Test 2: Login EXITOSO (5.1s)

  2 passed (9.3s)
```

---

## 🛑 Detener Todo

### **Detener los Tests**
```
Ctrl + C
```

### **Detener el Servidor**

Ve a la terminal donde está corriendo `npm run dev` y presiona:
```
Ctrl + C
```

---

## ⚠️ Solución de Problemas

### **Error: Puerto 3000 en uso**

```powershell
# Matar el proceso en el puerto 3000
npx kill-port 3000

# Luego iniciar de nuevo
npm run dev
```

---

### **Error: Cannot find module**

```powershell
# Reinstalar dependencias
npm install

# Instalar navegadores de Playwright
npx playwright install
```

---

### **Tests fallan sin razón aparente**

```powershell
# Limpiar caché y reinstalar
Remove-Item -Recurse -Force node_modules, .next
npm install
npm run dev
```

---

### **Navegador no se abre**

```powershell
# Reinstalar navegadores
npx playwright install --with-deps
```

---

## 📊 Comandos Avanzados

### **Ejecutar solo tests de login**
```powershell
npm run test:login
```

### **Modo debug (control total)**
```powershell
npx playwright test --debug
```
- Pausa antes de cada acción
- Puedes ejecutar paso a paso
- Inspector visual

### **Ver reporte HTML**
```powershell
npx playwright show-report
```
- Se abre después de ejecutar tests
- Muestra capturas y videos
- Ideal para analizar fallos

### **Generar tests automáticamente**
```powershell
npx playwright codegen localhost:3000
```
- Graba tus acciones
- Genera código del test
- Útil para crear nuevos tests

---

## 📝 Resumen de 2 Comandos

```powershell
# Terminal 1 (dejar abierta)
npm run dev

# Terminal 2 (ejecutar cuando quieras)
npm run test:headed
```

**¡Eso es todo!** 🎉

---

## 🔄 Flujo de Trabajo Diario

```
1. Abrir VS Code
   ↓
2. Abrir terminal → npm run dev
   ↓
3. Hacer cambios en el código
   ↓
4. Nueva terminal → npm run test:headed
   ↓
5. Ver si los tests pasan
   ↓
6. Si fallan → arreglar código
   ↓
7. Volver al paso 4
```

---

## 💡 Tips Rápidos

✅ **Deja el servidor corriendo** mientras desarrollas
✅ **Usa `test:headed`** para ver qué hacen los tests
✅ **Usa `npm test`** para verificación rápida
✅ **Usa `test:ui`** para debugging interactivo
✅ **Revisa la consola** para ver los logs paso a paso

---

## 📚 Más Información

- **QUICK_START.md** - Instalación y primeros pasos
- **COMO_FUNCIONAN_LOS_TESTS.md** - Explicación técnica detallada
- **README.md** - Documentación general del proyecto
- **TESTING_GUIDE.md** - Guía completa de testing

---

¿Listo para probar? 🚀

```powershell
npm run dev
```

```powershell
npm run test:headed
```
