# Captura Pediátrica

Aplicación de escritorio (Electron) para registrar pacientes y consultas pediátricas. Esta rama contiene los archivos fuente y un workflow de GitHub Actions para crear compilaciones y publicar instaladores en Releases cuando publiques un tag (ej. `v1.0.0`).

## ¿Qué incluye este repositorio?
- index.html, main.js, preload.js, empaquetar-proyecto.ps1
- package.json configurado para electron-builder
- Workflow de GitHub Actions para compilar en Windows y macOS y publicar los artefactos en una Release creada por tag

## Instrucciones rápidas
1. Instala Node.js (>=18).
2. En la carpeta del proyecto ejecuta:

   npm ci
   npm start

3. Para crear instaladores localmente:
   - Windows: npm run pack-win (en Windows)
   - macOS: npm run pack-mac (en macOS)

4. Para publicar automáticamente un instalador en GitHub Releases: crea un tag con formato `vX.Y.Z` y púshalo:

   git tag v1.0.0
   git push origin v1.0.0

El workflow de GitHub Actions compilará en runners Windows y macOS y subirá un archivo ZIP con la carpeta `dist` de cada plataforma a la Release creada.

## Notas sobre firma y notarización
- Firmar los instaladores (Windows) y notarizar (macOS) requiere credenciales privadas; NO deben guardarse en el repositorio. Si deseas soporte para firma automática en Actions, puedo añadir instrucciones para usar Secrets.

---
Contenido original de README-INSTRUCCIONES.txt trasladado y mejorado.