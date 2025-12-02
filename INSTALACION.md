# 📦 Instalación de Dependencias

## 🚀 Comandos de Instalación

### **1. Instalar dependencias de Node.js**
```powershell
npm install
```
Instala Next.js, React, Zustand, TypeScript y todas las librerías necesarias.

---

### **2. Instalar navegadores de Playwright**
```powershell
npx playwright install
```
Descarga Chromium, Firefox y Webkit para ejecutar los tests.

---

### **3. Instalar dotenv (variables de entorno)**
```powershell
npm install --save-dev dotenv
```
Maneja las variables de entorno del archivo `.env.local`.

---

### **4. Instalar tipos de TypeScript para dotenv**
```powershell
npm install --save-dev @types/dotenv
```
Agrega autocompletado y validación de tipos para dotenv.

---

## ⚡ Instalar TODO de una vez

```powershell
npm install && npx playwright install
```

---

## 🔄 Reinstalar desde cero

```powershell
Remove-Item -Recurse -Force node_modules, .next
npm install
npx playwright install
```

---

## ✅ Verificar instalación

```powershell
node --version
npm --version
npx playwright --version
```

---

## 📚 Documentación Relacionada

- `EJECUTAR_TESTS.md` - Cómo ejecutar los tests
- `QUICK_START.md` - Guía rápida de inicio
