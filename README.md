# FiloSoft — Pensamiento Crítico

Aplicación web educativa para el desarrollo del pensamiento crítico en la asignatura de Filosofía.

## Requisitos

- [Node.js](https://nodejs.org/) versión 18 o superior
- npm (viene incluido con Node.js)

## Cómo ejecutar

Abre la carpeta en VS Code, luego abre la terminal integrada (`Ctrl+ñ` o `View → Terminal`) y ejecuta:

```bash
npm install
npm run dev
```

Luego abre tu navegador en **http://localhost:5173**

## Cuentas de prueba

| Usuario        | Contraseña | Rol           |
|----------------|------------|---------------|
| admin          | admin123   | Administrador |
| prof_garcia    | prof123    | Profesor      |
| est_martinez   | est123     | Estudiante    |
| est_rodriguez  | est456     | Estudiante    |

## Tecnologías

- React 18 + Vite
- API de Anthropic (Claude) para corrección automática con IA
- Sin base de datos (estado en memoria para prototipo)
