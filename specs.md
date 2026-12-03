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
