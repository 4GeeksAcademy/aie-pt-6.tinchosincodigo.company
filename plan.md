# Plan — Sitio público de Brasaland

## Decisiones arquitectónicas

- Sitio estático en español como idioma base; el inglés queda como mejora opcional.
- Landing y formulario son documentos separados bajo `uis/website/`; Tailwind para estilos y JavaScript del formulario centralizado en `validation.js`.
- El envío del registro es simulado en cliente; no se presupone backend, persistencia ni envío real de correo.
- No se implementan reservas ni pedidos en línea. El aviso sobre pedidos permanece visible.

## Tareas ordenadas

- **T-01 — Preparar páginas y estructura canónica:** crear `uis/website/index.html` y `application.html`, con metadatos base, navegación y estructura accesible. Cubre **AC-01**, **AC-02**, **AC-05**.
- **T-02 — Construir landing:** incorporar copy y secciones del briefing, CTA, aviso de pedidos, diseño responsive y enlaces internos. Cubre **AC-01**, **AC-02**.
- **T-03 — Añadir contenido y SEO estructurado:** agregar contactos, ubicaciones, horarios, redes y Schema.org Restaurant, con `availableLanguage: ["Spanish"]`. Cubre **AC-02**.
- **T-04 — Construir formulario dependiente:** incluir todos los campos y opciones; implementar filtros País → Ciudad → Ubicación favorita. Cubre **AC-03**.
- **T-05 — Validar y simular registro:** aplicar reglas de validación y mensajes exactos, restricción de edad y términos; mostrar éxito solo tras registro válido. Cubre **AC-04**, **AC-05**.
