CAPTURA PEDIÁTRICA - INSTRUCCIONES

Para probar la app:
1. Instala Node.js desde nodejs.org si no lo tienes.
2. Abre PowerShell en esta carpeta.
3. Ejecuta:
   npm install
   npm start

Para crear instalador de Windows:
1. Abre PowerShell en esta carpeta.
2. Ejecuta:
   npm install
   npm run pack-win
3. El instalador se guardará en la carpeta dist.

Para crear ZIP del proyecto:
1. Clic derecho en empaquetar-proyecto.ps1.
2. Ejecutar con PowerShell.
3. El ZIP se creará en la misma carpeta.

Nota:
- Los datos de pacientes se guardan localmente en el navegador/app usando localStorage.
- Este ZIP incluye index.html, main.js, preload.js, package.json y el script corregido.
