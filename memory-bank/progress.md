# Project Progress

## Estado actual

Fase inicial de setup de arquitectura e infraestructura AI-ready en la rama `feature/agent-memory-bank`. El repositorio sigue siendo una plantilla de monorepo con documentación y estructura base; todavía no se ha implementado código de aplicación. El trabajo de esta fase establece contexto fiable, rutas canónicas y convenciones antes de iniciar implementaciones.

## Inicio de implementación Hito 1 — 2026-12-03

- Rama de trabajo indicada: `feat/brasaland-website`.
- Añadidos `specs.md` y `plan.md` en la raíz, y actualizado `AGENTS.md` para exigir su lectura antes de editar código, proteger `BRIEFING.md`, fijar las rutas web y exigir `git diff --check` antes de cada commit.
- Implementación inicial en `uis/website/`: landing española, página de registro Brasa Points y JavaScript cliente para campos dependientes y validación; el registro es simulado.
- Verificación y revisión final pendientes. No se ha realizado commit.

## Hitos completados

- Empresa elegida: **Brasaland**, documentada en `company-choice.md`.
- Contexto empresarial cargado en `CONTEXT.md` y `CONTEXT.es.md`.
- Briefing detallado disponible en `BRIEFING.md`.
- Creada la documentación inicial de memoria del proyecto en `memory-bank/projectbrief.md`, `memory-bank/techContext.md` y `memory-bank/progress.md`.
- Revisadas las guías del monorepo: ubicación oficial de interfaces, servicios, datos, agentes, skills, MCPs, workflows, paquetes, infraestructura y documentación.
- Creado `AGENTS.md` con lectura obligatoria de contexto, mapa oficial de carpetas, flujo pre-commit y archivos protegidos.
- Creadas las reglas del asistente en `.agents/rules/`: estructura del monorepo (siempre activa) y guardrails del dominio Brasaland (por patrón de archivo).
- Creada `.agents/skills/brasaland-feature-readiness/SKILL.md` para auditar cambios, verificaciones y actualización del memory bank antes de commit/PR.
- Creada la segunda skill `.agents/skills/brasaland-domain-validation/SKILL.md` para validar identidad, funcionalidades, rutas y restricciones de dominio Brasaland.
- `git diff --check` verificado tras esta actualización: limpio (código de salida 0).

## Auditoría de entrega — 2026-11-22

- Rama auditada: `feature/agent-memory-bank`. El alcance pendiente consta de reglas/skills de configuración en `.agents/`, `AGENTS.md` y documentos del memory bank; no hay código de aplicación nuevo.
- Alineación: los documentos revisados mantienen el contexto Brasaland, mercados Colombia/Florida, COP/USD, limitaciones de datos actuales y rutas canónicas; no se identificó contradicción en el alcance declarado.
- Rutas: no se crearon `uis/website` ni `uis/backoffice`; `services/` ya existe. No se observan directorios de aplicación paralelos.
- Validaciones: `git diff --check` sobre lo rastreado terminó con código 0. Los archivos no rastreados se inspeccionaron con `git diff --no-index --check` y no mostraron diagnósticos de whitespace. No se encontraron configuraciones de formatter, linter, build o tests aplicables a los documentos/configuración afectados; esos checks no están disponibles.
- Archivo protegido autorizado: el desarrollador confirmó explícitamente que el `BRIEFING.md` de la raíz es el briefing oficial incorporado para este hito y autorizó incluirlo en el commit de `feature/agent-memory-bank`. No se modificó su contenido durante esta auditoría.
- Decisión: levantado el bloqueo relativo a `BRIEFING.md`; la revisión final de readiness queda apta para commit con base en los checks disponibles y el estado verificado. No se hizo commit. Próximo paso: el desarrollador puede hacer el commit de los cambios revisados.

## Auditoría del sitio público — 2026-12-03

- Rama auditada: `feat/brasaland-website`. Cambios preexistentes en `uis/website/index.html` y `uis/website/application.html`; no se modificó código del sitio durante la auditoría. Sin cambios staged ni upstream configurado.
- Dominio: contenido, mercados, 14 locales, horarios, beneficios, contactos y aviso de pedidos coinciden con `BRIEFING.md`. JSON-LD parseable y concordante con el ejemplo, con `availableLanguage: ["Spanish"]`; no se ejecutó un validador externo de Schema.org. No se observaron aplicaciones paralelas en el alcance pendiente.
- Semántica: landmarks y encabezados sin saltos; todos los controles tienen label explícito o envolvente. Pendientes: asociación del error de términos mediante `aria-describedby`, nombre accesible más descriptivo del gráfico hero y evaluación de `figure`/`figcaption` para fotografías con leyenda.
- Verificación funcional con jsdom: formulario vacío bloqueado; registro válido con campos opcionales vacíos muestra éxito y enfoca el mensaje; opciones dependientes coinciden con los 14 locales y se limpian/deshabilitan al quitar el país; email inválido, prefijo telefónico de otro país y términos sin aceptar bloqueados.
- Fallos reproducidos: los nombres de validación `fullName`/`birthDate` no coinciden con los IDs `full-name`/`birth-date`; nombre o edad inválidos bloquean sin mensaje ni foco en el campo. El teléfono `+57 3------` se acepta. El éxito permanece visible al editar un registro ya validado. No hay botón de limpiar ni estilos de error/éxito por campo; los eventos de edición borran errores sin revalidar.
- Responsive: utilidades base móviles y variantes `sm:`/`md:` presentes; no es obligatorio usar `lg:`. Hay bloques `<style>` con reglas redundantes y variables sin uso, sin atributos `style`. Falta README propio y comando local documentado.
- Checks ejecutados: `node --check uis/website/validation.js` correcto; `git diff --check` y `git diff --cached --check` con código 0; `git diff HEAD --exit-code -- BRIEFING.md` con código 0. No hay scripts de formato, lint, build o tests configurados para el sitio.
- Servidor temporal verificado: `python -u -m http.server 8765 --bind 127.0.0.1 --directory uis/website`; ambas páginas y `validation.js` respondieron HTTP 200. No demuestra carga correcta de dependencias externas.
- Bloqueo de navegador: Chromium no arrancó por ausencia de `libglib-2.0.so.0`. No se verificaron renderizado, desbordamientos ni recorrido real con Tab/Shift+Tab/Enter; jsdom no sustituye esas pruebas.
- Decisión: BLOQUEADO para aprobación de commit/push. Corregir fallos, documentar ejecución y completar pruebas visuales y de teclado. Resolver si el límite de edad incluye exactamente 18 años: el código los admite, mientras el texto dice "mayor de 18". No se hizo commit ni push.

### Correcciones del sitio — 2026-12-04

- Aplicados los ajustes solicitados en los tres archivos oficiales: hero con `figure`/imagen descriptiva/`figcaption`, eliminación de CSS redundante y de la anulación de `tracking-*`, asociación accesible del error de términos, valores explícitos de origen y botón de limpiar.
- Corregidos IDs de validación, mensajes, foco, `aria-invalid` y estados visuales `data-state`. El teléfono cuenta dígitos reales y comprueba el prefijo del país; el límite solicitado queda definido como edad >= 18 años. Las ediciones revalidan y ocultan la confirmación; limpiar restaura campos, dependencias, mensajes y estados.
- Verificado con jsdom: envío vacío, nombre inválido/corregido, menor de edad y cumpleaños 18 exacto, teléfono inválido y válido de ambos países, prefijo incompatible, revalidación, foco de error/éxito, ocultación de éxito, 14 locales y limpieza completa. También se comprobó la estructura solicitada del HTML, JSON-LD parseable y sintaxis del JavaScript inline y externo.
- Servidor temporal con HTTP 200 para ambas páginas y `validation.js`; `git diff --check` correcto y briefing sin cambios contra `HEAD`. No se añadieron dependencias ni archivos de pruebas al repositorio.
- Pendientes de la auditoría anterior: validación visual/responsive y recorrido real de teclado (Chromium continúa sin las bibliotecas necesarias), documentación de ejecución local y configuración de upstream antes del primer push. No se hizo commit ni push.

### Semántica de historia y documentación local — 2026-12-04

- Convertida la fotografía de historia en `figure` con `alt` descriptivo y `figcaption`, sin ocultarla a tecnologías de asistencia.
- Creado `uis/website/README.md` con el comando Python 3, reenvío privado del puerto 8765 en Codespaces, rutas, dependencias externas y pasos para Lighthouse, PageSpeed Insights y comprobaciones manuales. PageSpeed requiere una URL pública autorizada, no localhost ni el puerto privado.
- Verificado con jsdom contra el briefing: JSON-LD completo (única adaptación: idioma Spanish), aviso de pedidos literal, dos figuras accesibles, labels y descripciones de todos los campos obligatorios, reglas CSS de estado/foco, ocho mensajes exactos, bloqueo y foco, revalidación, teléfonos CO/US, edad >= 18, ocultación del éxito y limpieza tras éxito/errores. El formulario y JavaScript ya satisfacían estos ajustes; no necesitaron cambios adicionales.
- Sintaxis del JavaScript externo e inline correcta; `git diff --check` correcto; `BRIEFING.md` intacto contra `HEAD`. El comando documentado sirvió ambas páginas y el JavaScript con HTTP 200; servidor temporal detenido tras la verificación.
- Permanecen pendientes Lighthouse/PageSpeed y las comprobaciones visuales/responsive y de teclado reales. La comprobación de reglas CSS con jsdom no certifica el foco renderizado. No se hizo commit ni push.

### Consolidación de documentación — 2026-12-04

- Por solicitud del desarrollador, trasladada la información de `uis/website/README.md` a la sección «Ejecución local y verificación» de `specs.md` y eliminado el README. Se conservan las instrucciones de Codespaces, puerto privado, dependencias externas, Lighthouse, PageSpeed y pruebas manuales y básicas.
- Cambio exclusivamente documental, sin modificaciones adicionales al sitio ni al briefing. No se hizo commit ni push.

### Rendimiento del sitio público — 2026-12-09

- Rama `feat/brasaland-website`: ambas páginas sustituyen Tailwind Play CDN por una hoja local minificada. La landing precarga el hero con candidatos responsivos y conserva la carga diferida de la imagen secundaria.
- Se mantienen el contenido del briefing, el JSON-LD `Restaurant`, las clases Tailwind y la validación del formulario. La hoja se recompiló sin diferencias; `node --check` pasó para `validation.js` y la configuración. Las páginas y la hoja respondieron HTTP 200, y `BRIEFING.md` sigue intacto.
- No hay suite de tests, linter ni formateador configurados para el sitio. Pendiente: verificar en Chrome el primer pintado y el formulario, y adjuntar al PR una nueva medición Lighthouse móvil. Chromium no arranca en el contenedor por bibliotecas de sistema faltantes; no se ha confirmado la meta de rendimiento.

## Próximos pasos previstos

1. Ejecutar el flujo de entrega definido en `AGENTS.md` y auditar la rama con `.agents/skills/brasaland-feature-readiness/SKILL.md`.
2. Corregir cualquier fallo, confirmar el diff y las validaciones, y abrir el Pull Request.
3. Tras completar la entrega de esta fase y acordar decisiones de arquitectura pendientes, priorizar la primera pieza de producto con base en la selección inicial (Operaciones, Compras, Dirección y Tecnología; idea inicial de agente para reposición), sin perder de vista los objetivos empresariales más amplios.

## Control de alcance

En esta fase se añadieron únicamente instrucciones y configuración del asistente en la raíz y bajo `.agents/`, además de actualizar este registro. No se implementaron aplicaciones, servicios, agentes de producto ni infraestructura, ni se crearon carpetas de aplicación fuera del mapa oficial.
