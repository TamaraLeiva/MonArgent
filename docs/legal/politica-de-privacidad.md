# Política de Privacidad y Protección de Datos Personales — MonArgent

**Versión:** 1.0-borrador  
**Fecha de vigencia:** [PENDIENTE DE COMPLETAR]  
**Última actualización:** 2026-11-29  
**Jurisdicción:** República Argentina

> Documento redactado sobre la base del funcionamiento observado en el repositorio de MonArgent al 2026-11-29 y de la auditoría legal/funcional realizada. Constituye una base para revisión académica y profesional. **No reemplaza la revisión por asesoría legal matriculada ni garantiza cumplimiento legal integral.**

## 1. Responsable del tratamiento

| Dato | Valor |
|---|---|
| Responsable / titular del proyecto | [PENDIENTE DE COMPLETAR — nombre y apellido / razón social / unidad académica responsable] |
| Proyecto | MonArgent — Trabajo Final Integrador / tesis de la Tecnicatura Universitaria en Programación (UTN) |
| Domicilio | [PENDIENTE DE COMPLETAR] |
| Correo de contacto para privacidad | monargent2026@gmail.com *(correo declarado en la interfaz actual; verificar titularidad y carácter oficial antes de la publicación definitiva)* |
| Registro ante AAIP | [PENDIENTE DE COMPLETAR / VERIFICAR SI CORRESPONDE] |

## 2. Marco normativo de referencia

Esta política se redacta tomando como referencia el marco normativo argentino indicado para el proyecto:

- Constitución Nacional, art. 43, tercer párrafo (hábeas data).
- Ley N° 25.326 de Protección de los Datos Personales (texto actualizado consultado en Argentina.gob.ar al 2026-11-29).
- Decreto N° 1558/2001, reglamentario de la Ley 25.326 (texto actualizado consultado en Argentina.gob.ar al 2026-11-29).
- Disposición AAIP 18/2015, sobre recomendaciones para aplicaciones que acceden a datos personales, en cuanto resulte aplicable. **[PENDIENTE DE VERIFICACIÓN LEGAL: confirmar vigencia y texto oficial aplicable en AAIP/Boletín Oficial antes de la publicación definitiva]**.
- Ley N° 24.240 de Defensa del Consumidor, cuando corresponda.
- Código Civil y Comercial de la Nación, cuando corresponda.

La referencia a estas normas no implica cita exhaustiva de artículos ni afirmación de cumplimiento automático. Cualquier referencia normativa específica debe ser validada antes de la publicación definitiva.

## 3. Alcance

Esta política describe cómo MonArgent recopila, utiliza, almacena, comparte y protege datos personales cuando el usuario crea una cuenta, utiliza la aplicación, carga información financiera, usa funciones de OCR/IA, participa en grupos o se comunica con el responsable.

## 4. Datos que se recopilan

### 4.1. Datos de cuenta y perfil

| Dato | Obligatorio | Finalidad | Evidencia técnica observada |
|---|---:|---|---|
| Nombre y apellido | Sí | Alta, identificación y personalización básica de la cuenta | `RegisterRequest`, `User.name`, `User.lastname` |
| Correo electrónico | Sí | Alta, verificación, acceso, comunicaciones operativas | `User.email`, `VerificationCode.email` |
| Contraseña | Sí al completar verificación | Autenticación y seguridad | `User.password`; se almacena mediante `PasswordEncoder` |
| Estado de verificación | Sí | Habilitar el acceso a la cuenta | `User.verified` |
| Fecha de creación de cuenta | Sí | Administración de la cuenta y trazabilidad interna | `User.createdAt` |
| Alias de Mercado Pago | No | Facilitar liquidaciones en grupos | `User.mpAlias` |
| Fecha de cobro/sueldo | No | Perfil financiero y funciones relacionadas | `User.salaryDate`, `FinancialProfile.salaryDate` |

### 4.2. Datos financieros y de uso dentro de la app

| Categoría | Datos observados | Obligatorio | Finalidad |
|---|---|---:|---|
| Perfil financiero | Ingreso mensual, fecha de cobro/sueldo, modelo financiero, meta de ahorro mensual, moneda | No | Configurar perfil y generar visualizaciones/cálculos financieros |
| Transacciones | Título, descripción, monto, fecha, tipo, categoría, vínculos con recibo/grupo | No | Registrar y gestionar movimientos personales |
| Categorías | Nombre, icono, color, tipo | No | Organizar movimientos |
| Gastos fijos | Título, monto, día de vencimiento, fechas, categoría, estado | No | Planificación de gastos recurrentes |
| Límites de gasto | Monto límite, monto actual, mes, año, categoría | No | Control presupuestario |
| Objetivos de ahorro | Título, descripción, montos, fecha objetivo, estado | No | Seguimiento de metas |
| Calendario | Título, descripción, día/mes/hora, tipo, estado | No | Organización de vencimientos/eventos |
| Notificaciones | Tipo, mensaje, referencia, estado de lectura, fecha | No | Informar eventos internos de la app |
| Recomendaciones | Tipo, mensaje, impacto estimado, fecha | No | Mostrar sugerencias orientativas |

### 4.3. Datos de grupos, terceros y comprobantes

| Categoría | Datos observados | Obligatorio | Finalidad |
|---|---|---:|---|
| Grupos | Título, descripción, estado, miembros, gastos, deudas, confirmaciones | No | Gestión colaborativa de gastos |
| Invitados cargados por usuarios | Nombre visible, alias MP, email opcional | No | Identificar participantes e informar liquidaciones |
| Comprobantes de liquidación | Archivo JPG/PNG/PDF, nombre almacenado, tipo de contenido, fecha de carga, estado de confirmación, monto/método según flujo | No | Acreditar pagos/liquidaciones entre participantes |

**Importante:** el usuario puede cargar datos de terceros en grupos. Debe hacerlo solo cuando cuente con base legítima o autorización suficiente y limitar la información al mínimo necesario.

### 4.4. Datos de importación, OCR e IA

| Categoría | Datos observados | Finalidad |
|---|---|---|
| Recibos/importaciones | Texto extraído, monto detectado, comercio detectado, categoría sugerida, estado, nombre de archivo origen según flujo | Importar movimientos y permitir confirmación por el usuario |
| Archivos enviados a OCR/IA | Imagen/PDF o contenido del ticket, según la función utilizada | Extraer texto o interpretar movimientos |
| Contexto enviado a recomendaciones | Datos financieros agregados del usuario (gastos por categoría, objetivos, límites) | Generar recomendaciones orientativas |

No se observó en el código auditado que MonArgent envíe nombre y apellido o correo electrónico al prompt de recomendaciones; sí se observó envío de contexto financiero agregado. **[PENDIENTE DE VERIFICACIÓN]**: revisar prompts/logs efectivos en producción.

### 4.5. Datos técnicos y de seguridad

| Categoría | Datos observados | Observación |
|---|---|---|
| Códigos de verificación | Email, código, propósito, vencimiento, estado | Usados para alta y recuperación de contraseña |
| Sesión/autenticación | JWT, versión de token (`tokenVersion`) | JWT firmado HS256 con expiración configurable; invalidación por cambio/reset de contraseña |
| Almacenamiento local del navegador | `localStorage` / `sessionStorage` | Se observó uso para JWT, emails temporales de flujo, preferencias, caché OCR y flags PWA. No se observaron cookies propias de sesión en el frontend auditado |
| Logs técnicos | Eventos, errores, IDs, emails o mensajes de proveedores pueden aparecer según implementación | **[PENDIENTE DE VERIFICACIÓN]** configuración real, acceso y retención en producción |
| Metadatos de infraestructura | IP, user-agent u otros metadatos | Pueden ser procesados por hosting, proxies o proveedores. **[PENDIENTE DE VERIFICACIÓN]** |

## 5. Finalidades del tratamiento

MonArgent trata datos personales para:

1. **Prestación del servicio:** crear cuentas, autenticar usuarios y operar las funcionalidades solicitadas.
2. **Seguridad:** verificar identidad, prevenir abuso, aplicar límites de intentos, proteger cuentas y detectar errores.
3. **Comunicaciones operativas:** enviar códigos de verificación, recuperación de contraseña y avisos necesarios.
4. **Importación asistida:** procesar tickets/archivos con OCR e IA cuando el usuario lo solicita.
5. **Recomendaciones orientativas:** generar sugerencias a partir de datos financieros del usuario.
6. **Gestión colaborativa:** administrar grupos, gastos compartidos, liquidaciones y comprobantes.
7. **Atención y cumplimiento:** responder consultas, gestionar solicitudes de derechos y cumplir obligaciones legales aplicables.

MonArgent no vende datos personales.

## 6. Base de legitimación y consentimiento

Según el tratamiento y la implementación final, las bases de legitimación pueden incluir:

- **Ejecución de la relación con el usuario:** para prestar las funcionalidades solicitadas.
- **Consentimiento:** para el alta y para tratamientos que requieran aceptación informada, especialmente cuando impliquen transmisión a terceros o tratamientos opcionales.
- **Medidas de seguridad e interés legítimo:** para prevenir fraude, abuso o incidentes, con proporcionalidad.
- **Obligación legal:** cuando corresponda conservar o comunicar información ante requerimientos válidos.

### 6.1. Estado actual del consentimiento

Al momento de esta actualización:

- El registro exige aceptación explícita obligatoria de Términos y Condiciones y de Política de Privacidad mediante casillas separadas.
- El backend valida ambas aceptaciones y persiste fecha/hora y versión en el flujo de registro/verificación y en el usuario creado.
- **Pendiente antes de publicación definitiva:** validar migraciones en todos los ambientes, formalizar versionado documental, definir evidencias mínimas proporcionadas y evaluar consentimientos específicos separados para tratamientos opcionales.

### 6.2. Mecanismo propuesto antes de publicar

Antes de la publicación definitiva, se recomienda implementar:

- Aceptación expresa de Términos y Condiciones.
- Aceptación expresa y separada de la Política de Privacidad.
- Consentimientos específicos, separados y opcionales cuando corresponda (por ejemplo, tratamientos no estrictamente necesarios).
- Registro verificable de: usuario, documento, versión, fecha/hora, acción, y metadatos mínimos proporcionales.
- Posibilidad de revocar consentimientos opcionales con el mismo nivel de facilidad con que fueron otorgados.

## 7. Compartición con terceros y proveedores externos

MonArgent puede compartir datos con terceros solo en la medida necesaria para operar el servicio.

| Destinatario | Datos que pueden intervenir | Finalidad | Contexto | Observación |
|---|---|---|---|---|
| OCR.Space | Archivo/imagen/PDF del ticket, nombre de archivo y contenido necesario para OCR | Extraer texto de tickets | Importación de ticket/archivo | Integración observada en `OCRSpaceServiceImpl`. No afirmar políticas de retención/uso del proveedor sin verificación oficial. |
| Google Gemini | Texto OCR; imagen/PDF en fallback de visión; contexto financiero agregado para recomendaciones | Extraer movimientos y generar recomendaciones orientativas | Importación asistida y recomendaciones | Integración observada en `GeminiAiCompletionClient`, `GeminiFinancialExtractionServiceImpl`, `RecommendationServiceImpl`. No afirmar ausencia de transferencia internacional o uso secundario sin verificación oficial. |
| Proveedor de correo (SMTP/Brevo) | Correo electrónico y contenido operativo del código/mensaje | Verificación y recuperación de contraseña | Alta, verificación, reset | Configurable por propiedades de la app. |
| Infraestructura de hosting/BD | Datos almacenados y metadatos técnicos | Alojamiento y operación | Operación general | **[PENDIENTE DE VERIFICACIÓN]** proveedor, ubicación, backups, contratos. |
| Otros usuarios del grupo | Nombre visible, gastos, saldos, alias MP, comprobantes según flujo | Gestión de gastos compartidos | Funcionalidad de grupos | Debe aplicarse minimización. |
| Autoridades competentes | Datos requeridos por norma o mandato válido | Cumplimiento legal | Requerimientos válidos | Solo cuando corresponda legalmente. |

**Transferencias internacionales:** OCR, IA, correo o hosting pueden implicar tratamiento fuera de Argentina según proveedor/configuración. Antes de publicar la versión definitiva, debe verificarse la ubicación del tratamiento, documentación contractual y medidas aplicables. **[PENDIENTE DE VERIFICACIÓN]**

## 8. Seguridad de la información

### 8.1. Medidas verificadas en el código

- Contraseñas almacenadas mediante hashing/codificación con `PasswordEncoder` de Spring Security; no se observó almacenamiento en texto plano.
- Autenticación con JWT firmado (HS256), expiración configurable (`jwt.expiration-ms`, por defecto 24 horas) y `tokenVersion` para invalidación tras cambio/reset de contraseña.
- Controles de acceso por autenticación y reglas de seguridad en `SecurityConfig`.
- Rate limiting configurable para endpoints sensibles.
- Validación y sanitización de comprobantes: tamaño máximo 5 MB, tipos JPG/PNG/PDF, validación por magic bytes y saneamiento de imágenes.
- Encabezados de seguridad HTTP configurados en backend (CSP para API, no-referrer, frame deny, HSTS, permissions policy).

### 8.2. Aspectos no comprobados o pendientes

- Cifrado en tránsito en el despliegue real (HTTPS). **[PENDIENTE DE VERIFICACIÓN]**
- Cifrado en reposo en base de datos, discos o backups. **[PENDIENTE DE VERIFICACIÓN]**
- Política formal de backups, restauración y acceso interno. **[PENDIENTE DE VERIFICACIÓN]**
- Política formal de retención y depuración automática. **[PENDIENTE DE VERIFICACIÓN]**
- Procedimiento de respuesta ante incidentes de seguridad. **[PENDIENTE DE COMPLETAR]**

MonArgent aplica medidas razonables según lo observado, pero ningún sistema garantiza seguridad absoluta.

## 9. Conservación de datos

| Categoría | Plazo / estado | Observación |
|---|---|---|
| Cuenta y datos financieros | Mientras la cuenta esté activa o hasta solicitud válida de supresión, salvo excepción legítima | Debe implementarse flujo efectivo de baja/supresión. |
| Códigos de verificación | Hasta vencimiento, uso o reemplazo; depuración periódica recomendada | Existen eliminaciones en flujos, pero falta política formal. |
| Comprobantes de liquidación | Mientras sean necesarios para la finalidad del grupo o hasta eliminación/solicitud válida | Archivos en disco local; definir retención y borrado. |
| Logs técnicos | Plazo mínimo necesario para seguridad y diagnóstico | **[PENDIENTE DE COMPLETAR]** |
| Backups | Según política técnica y legal | **[PENDIENTE DE VERIFICACIÓN]** |

No se conservarán datos por más tiempo del necesario para las finalidades informadas, salvo obligación legal, deber legítimo de conservación o necesidad de defensa ante reclamos.

## 10. Derechos de los titulares de datos

Conforme al marco normativo argentino aplicable, el titular de los datos puede solicitar:

- **Acceso:** conocer si se tratan datos y obtener información relacionada.
- **Rectificación:** corregir datos inexactos.
- **Actualización:** mantener los datos actualizados.
- **Supresión:** solicitar eliminación cuando corresponda.
- Otros derechos que correspondan según la normativa vigente y el caso concreto. **[PENDIENTE DE VERIFICACIÓN LEGAL]**

### 10.1. Procedimiento de solicitud

Para ejercer derechos, el usuario puede escribir a **monargent2026@gmail.com** *(verificar canal oficial)* con asunto “Privacidad y Datos Personales — MonArgent”, indicando:

1. Nombre y correo asociado a la cuenta.
2. Derecho que desea ejercer.
3. Descripción clara de la solicitud.
4. Información adicional razonable para verificar identidad.

El responsable deberá definir internamente plazos, responsables y mecanismo de trazabilidad. **[PENDIENTE DE COMPLETAR]**

### 10.2. Estado actual

Al momento de esta revisión, **no existe** en la aplicación un flujo automatizado de autoservicio para ejercer derechos o eliminar la cuenta. Las solicitudes deben canalizarse por contacto y gestionarse manualmente hasta que se implemente el mecanismo técnico correspondiente.

### 10.3. Autoridad de control

Si el titular considera que su solicitud no fue atendida adecuadamente, puede informarse sobre los canales disponibles ante la Agencia de Acceso a la Información Pública (AAIP), conforme la normativa vigente. **[PENDIENTE DE VERIFICACIÓN LEGAL: incluir texto y canal final de reclamo ante AAIP antes de publicar]**

## 11. Eliminación de cuenta y datos personales

### 11.1. Estado actual (transparente)

La auditoría determinó que **actualmente no existe un flujo técnico implementado** para eliminar cuenta y datos personales desde la aplicación. No debe afirmarse que existe eliminación automática, inmediata ni autoservicio.

### 11.2. Procedimiento actualmente disponible

Hasta que se implemente el flujo técnico, el usuario puede solicitar la baja por correo al canal de privacidad. Este procedimiento es un **mecanismo de solicitud** sujeto a verificación de identidad, alcance técnico real y evaluación de excepciones legítimas.

### 11.3. Mejora técnica pendiente

Antes de publicar la funcionalidad como disponible, se debe implementar:

- Endpoint autenticado de solicitud de baja.
- Confirmación fuerte de identidad (reautenticación/código).
- Borrado o anonimización en cascada en base de datos.
- Eliminación de comprobantes/archivos en disco asociados.
- Registro interno de la solicitud y resultado.
- Política clara para datos en proveedores externos.

### 11.4. Datos a eliminar o anonimizar

Cuando se implemente o ejecute el procedimiento, deberían contemplarse:

- Cuenta: nombre, apellido, email, alias MP, fecha de cobro, credenciales, perfil financiero.
- Datos financieros: transacciones, categorías, gastos fijos, límites, objetivos, eventos, notificaciones, recomendaciones, recibos.
- Códigos de verificación asociados.
- Comprobantes y archivos cargados por el usuario, cuando corresponda.
- Participación en grupos: eliminar o anonimizar según impacto en terceros e integridad de registros compartidos.

### 11.5. Datos que podrían conservarse excepcionalmente

- Información requerida por obligación legal. **[PENDIENTE DE VERIFICACIÓN LEGAL]**
- Registros mínimos para defensa ante reclamos, fraude o seguridad, por el plazo estrictamente necesario. **[PENDIENTE DE COMPLETAR]**
- Datos anonimizados que no permitan identificar al titular.
- Información necesaria para mantener la integridad de registros compartidos con terceros, aplicando minimización o anonimización cuando sea posible.

### 11.6. Proveedores externos

Cuando los datos hayan sido enviados a proveedores externos (OCR, IA, correo, hosting), MonArgent debe informar el alcance real de la eliminación posible. **No debe afirmarse** eliminación automática en sistemas de terceros sin confirmación técnica y contractual.

## 12. Menores de edad

MonArgent no está dirigida específicamente a menores. **[PENDIENTE DE COMPLETAR / VERIFICAR]**: definir edad mínima, política de tratamiento y mecanismo de control razonable. Ante conocimiento de tratamiento indebido de datos de menores sin autorización correspondiente, el responsable deberá adoptar medidas razonables para bloquear o eliminar la información cuando corresponda.

## 13. Cookies y almacenamiento local

Al momento de la auditoría:

- No se observaron cookies propias de autenticación en el frontend.
- Se observó uso de `localStorage` para JWT y datos de flujo.
- Se observó uso de `localStorage/sessionStorage` para preferencias, caché OCR y retorno de autenticación.

La versión definitiva debe describir con precisión cualquier cookie, SDK, analítica o almacenamiento local incorporado en producción.

## 14. Cambios a esta política

El responsable puede actualizar esta política. La versión vigente será la publicada en la aplicación con fecha de actualización y versión. Los cambios sustanciales deberán notificarse por un medio razonable. Cuando el tratamiento requiera consentimiento, se solicitará nuevamente si corresponde.

## 15. Contacto

- **Correo de privacidad:** monargent2026@gmail.com *(verificar canal oficial)*
- **Asunto sugerido:** “Privacidad y Datos Personales — MonArgent”

## 16. Control de versiones

| Versión | Fecha | Descripción | Responsable |
|---|---|---|---|
| 1.0-borrador | 2026-11-29 | Revisión y finalización documental para revisión académica/legal. | [PENDIENTE DE COMPLETAR] |