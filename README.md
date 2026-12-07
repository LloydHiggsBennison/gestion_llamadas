# Gestión de llamadas

Página de apoyo para Carmen Montero: guía paso a paso de llamadas, consulta de seguros Oncológico y Hospitalario Andes Salud, y asistente documental.

## Funciones

- Recorrido guiado según la respuesta del cliente.
- Fichas, comparativa y manejo de objeciones.
- Primas hospitalarias en UF y pesos tal como aparecen en la ficha.
- Asistente de consulta con referencias a las páginas de los PDF.
- Resúmenes de llamada para copiar o descargar.

## Asistente documental

Funciona en el navegador con un índice de información transcrita o resumida de los dos documentos. No utiliza un modelo generativo, API, credenciales ni servicios externos para responder. Ante una pregunta sin coincidencia suficiente, muestra esa limitación. No confirma cobertura o elegibilidad individual.

La base está en `dist/document-knowledge.js`; la interfaz, en `dist/document-chat.js`. Los documentos originales están en `dist/docs/`. Los precios en pesos conservan la referencia histórica publicada por la ficha; no se recalculan con una UF actual. Si cambian los PDF, debe revisarse también el índice documental.

## Ejecutar y verificar

Requiere Node.js 20 o posterior. No requiere dependencias de npm.

```sh
npm run check
npm start
```

La vista local se abre en `http://127.0.0.1:5173`. También se pueden servir los archivos de `dist/` con cualquier servidor estático.

## Vercel

Importar este repositorio con el nombre de proyecto `gestion_llamadas`. La configuración de `vercel.json` ejecuta las comprobaciones y publica `dist/`. No requiere variables de entorno. La rama de producción es `main`.

## Datos de las llamadas

Se mantienen solo durante la sesión en memoria del navegador. No se envían a un servidor ni se guardan tras recargar. Copiar o descargar el resumen antes de iniciar otra llamada si se necesita conservarlo. Las fuentes tipográficas se cargan desde Google Fonts; las consultas del asistente se procesan localmente.

Las fichas comerciales no reemplazan las condiciones completas de una póliza. Los guiones son sugerencias de redacción; los datos de producto proceden de las fichas aportadas.
