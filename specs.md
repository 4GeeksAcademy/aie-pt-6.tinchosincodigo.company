# Especificación — Sitio público de Brasaland (Hito 1)

## Alcance

Sitio público en español como idioma base, con landing informativa y formulario separado de registro digital a Brasa Points. El segundo idioma es opcional. El formulario simula el envío. No se ofrecen reservas ni pedidos en línea.

## Restricciones e invariantes

- Usar Tailwind y mantener el sitio responsive, accesible y optimizado para SEO.
- Rutas canónicas: `uis/website/index.html`, `uis/website/application.html` y `uis/website/validation.js`.
- No modificar `BRIEFING.md`. Mostrar literalmente el aviso de pedidos indicado allí.
- La landing incluirá Schema.org `Restaurant`; si solo hay español, `availableLanguage` contendrá únicamente `Spanish`.
- Landing: header y navegación Inicio | Ubicaciones | Menú | Brasa Points | Contacto; hero con copy del briefing y CTA al formulario; historia; tres pilares; ubicaciones y horarios; beneficios Brasa Points; contactos; footer © 2025 y enlaces sociales.
- Formulario captura nombre completo, email, teléfono, país, ciudad, ubicación favorita (opcional), preferencias alimentarias (opcional), cómo nos conoció, fecha de nacimiento, aceptación de términos y suscripción a ofertas (opcional, desmarcada por defecto).
- Ciudad depende del país y ubicación favorita depende de país y ciudad, usando exactamente las opciones del briefing. Solo mayores de 18 pueden registrarse.

## Criterios de aceptación (EARS)

- **AC-01:** Cuando una persona abre la landing, el sitio deberá mostrar las secciones requeridas, en el orden y con el contenido especificados en el briefing, navegación y CTA enlazado al registro.
- **AC-02:** Cuando una persona consulta la landing, el sitio deberá mostrar ubicaciones, horarios, beneficios, contactos, aviso de pedidos y footer del briefing, además del marcado Schema.org requerido con idioma disponible coherente con los idiomas implementados.
- **AC-03:** Cuando se selecciona un país, el formulario deberá limitar las ciudades a las de ese país; cuando se selecciona país y ciudad, deberá limitar las ubicaciones favoritas a las correspondientes definidas en el briefing.
- **AC-04:** Cuando se intenta enviar un formulario inválido, el sistema deberá impedir el envío y mostrar los mensajes específicos del briefing para nombre, email, teléfono, país, ciudad, origen, edad y términos; los campos opcionales no impedirán el envío.
- **AC-05:** Cuando todos los datos obligatorios son válidos, la persona es mayor de 18 años y acepta términos, el sistema deberá simular el envío y mostrar íntegro el mensaje de éxito del briefing. La experiencia no deberá presentarse como reserva ni pedido.

## Ejecución local y verificación

Landing en español y formulario Brasa Points del Hito 1, con HTML5, Tailwind CSS y JavaScript vanilla. El registro es simulado: no guarda datos ni envía correos reales. No admite reservas ni pedidos.

### Ejecutar en Codespaces

Desde la raíz del repositorio, con Python 3 disponible:

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory uis/website
```

1. Abre la pestaña **Ports / Puertos** de VS Code.
2. Si el puerto no aparece automáticamente, selecciona **Forward a Port / Reenviar un puerto** e introduce `8765`.
3. Mantén su visibilidad **Private / Privado** y usa **Open in Browser / Abrir en el navegador**.
4. La ruta `/` abre la landing; `/application.html` abre el formulario.

En un entorno local, abre `http://127.0.0.1:8765/`. Detén el servidor con `Ctrl+C`.

No se necesita instalar paquetes para servir el sitio: ambas páginas usan la hoja Tailwind estática incluida en `uis/website/tailwind.css`. Solo las imágenes se cargan desde Unsplash.

Al cambiar utilidades de Tailwind o su configuración, regenera la hoja desde la raíz (requiere Node.js y npm) e incluye el resultado en el cambio:

```bash
npm exec --yes --package=tailwindcss@3.4.17 -- tailwindcss --config uis/website/tailwind.config.cjs --minify --output uis/website/tailwind.css
```

### Auditoría en navegador

#### Lighthouse

1. Abre cada página en Chrome y espera a que carguen estilos e imágenes.
2. Abre DevTools y la pestaña **Lighthouse**.
3. Selecciona rendimiento, accesibilidad, buenas prácticas y SEO.
4. Ejecuta una auditoría **Mobile** y otra **Desktop** en ambas páginas. Conserva los informes y registra URL, fecha y condiciones de ejecución; no des por aprobadas categorías sin medirlas.

Lighthouse no sustituye las comprobaciones manuales:

- Prueba anchos de 320, 375, 768 y 1440 px. Comprueba que no hay desplazamiento horizontal ni contenido cortado.
- Recorre enlaces y controles con `Tab` y `Shift+Tab`; activa enlaces y botones con `Enter` y checkboxes con espacio. El foco debe seguir visible también en controles válidos o inválidos.
- Envía vacío: deben aparecer los ocho mensajes del briefing y el foco debe ir al nombre completo.
- Prueba nombre de una palabra, email inválido, teléfono con prefijo incompatible y fecha de una persona menor de 18. Corrige los datos y comprueba mensajes, `aria-invalid` y `data-state`.
- Comprueba el cumpleaños exacto de 18 años, los prefijos `+57`/`+1` y los filtros país → ciudad → local.
- Envía datos válidos: debe aparecer la confirmación simulada. Edita cualquier dato y comprueba que desaparece.
- Usa **Limpiar formulario** tras errores y tras un envío válido: debe vaciar campos, desmarcar checkboxes, restaurar/deshabilitar ciudad y local, quitar errores/estados y enfocar el nombre.

#### PageSpeed Insights

Abre <https://pagespeed.web.dev/> y analiza ambas rutas de una versión publicada con URL HTTPS pública y autorizada. Revisa los resultados móvil y escritorio.

PageSpeed Insights no puede acceder a `localhost` ni a un puerto privado de Codespaces. Para desarrollo privado, utiliza Lighthouse local; no hagas público el Codespace solo para ejecutar la auditoría. No introduzcas datos personales reales durante las pruebas.

### Comprobaciones básicas

Desde la raíz del repositorio:

```bash
node --check uis/website/validation.js
git diff --check
git diff HEAD --exit-code -- BRIEFING.md
```

El último comando debe terminar con código `0`: el briefing es de solo lectura. El sitio no tiene scripts propios de lint, build ni una suite de tests configurada.
