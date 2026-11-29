import React from 'react';
import { Link } from 'react-router-dom';
import LegalLayout from '../../components/legal/LegalLayout';
import { usePreferences } from '../../context/PreferencesContext';

const Section = ({ title, children }) => (
  <section>
    <h2 className="text-base font-semibold text-white mb-2">{title}</h2>
    <div className="space-y-2">{children}</div>
  </section>
);

const Item = ({ label, children }) => (
  <li>
    <strong className="text-slate-200">{label}</strong> {children}
  </li>
);

const PrivacyPage = () => {
  const { language } = usePreferences();
  const en = language === 'en';

  return (
    <LegalLayout title={en ? 'Privacy and Personal Data Policy' : 'Política de Privacidad y Protección de Datos Personales'}>
      <p>
        {en
          ? 'This policy explains what personal data MonArgent collects, why it is used, how it is protected, when it may be shared with third parties, and how you can exercise your rights. It should be read together with the Terms and Conditions.'
          : 'Esta política explica qué datos personales recopila MonArgent, para qué se usan, cómo se protegen, cuándo pueden compartirse con terceros y cómo podés ejercer tus derechos. Debe leerse junto con los Términos y Condiciones.'}
      </p>
      <p className="text-slate-400 text-xs sm:text-sm">
        {en
          ? 'Version: 1.0-draft · Last update: 2026-11-29 · Jurisdiction: Argentine Republic. Draft for academic/professional review; not legal advice.'
          : 'Versión: 1.0-borrador · Última actualización: 2026-11-29 · Jurisdicción: República Argentina. Borrador para revisión académica/profesional; no constituye asesoramiento legal.'}
      </p>

      <Section title={en ? '1. Data controller' : '1. Responsable del tratamiento'}>
        <ul className="list-disc pl-5 space-y-1">
          <Item label={en ? 'Responsible:' : 'Responsable:'}>[PENDIENTE DE COMPLETAR]</Item>
          <Item label={en ? 'Project:' : 'Proyecto:'}>MonArgent — UTN TFI/thesis.</Item>
          <Item label={en ? 'Address:' : 'Domicilio:'}>[PENDIENTE DE COMPLETAR]</Item>
          <Item label={en ? 'Privacy contact:' : 'Contacto de privacidad:'}>
            <a href="mailto:monargent2026@gmail.com" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">monargent2026@gmail.com</a>
            {en ? ' (verify official ownership before final publication).' : ' (verificar titularidad oficial antes de la publicación definitiva).'}
          </Item>
        </ul>
      </Section>

      <Section title={en ? '2. Data we collect' : '2. Datos que recopilamos'}>
        <ul className="list-disc pl-5 space-y-1">
          <Item label={en ? 'Account/profile:' : 'Cuenta/perfil:'}>{en ? 'name, last name, email, password (stored using PasswordEncoder hashing/encoding, not plain text), verification status, account creation date, optional Mercado Pago alias, optional salary/pay date.' : 'nombre, apellido, correo electrónico, contraseña (almacenada mediante hash/codificación con PasswordEncoder, no en texto plano), estado de verificación, fecha de creación, alias de Mercado Pago opcional, fecha de cobro/sueldo opcional.'}</Item>
          <Item label={en ? 'Financial data:' : 'Datos financieros:'}>{en ? 'financial profile (monthly income, salary date, financial model, monthly savings goal, currency), transactions, categories, fixed expenses, spending limits, savings goals, calendar events.' : 'perfil financiero (ingreso mensual, fecha de cobro, modelo financiero, meta de ahorro mensual, moneda), transacciones, categorías, gastos fijos, límites de gasto, objetivos de ahorro, eventos de calendario.'}</Item>
          <Item label={en ? 'Groups and third parties:' : 'Grupos y terceros:'}>{en ? 'groups, members, shared expenses, debts, confirmations, guest members (display name, Mercado Pago alias, optional email), settlement proofs and related metadata.' : 'grupos, miembros, gastos compartidos, deudas, confirmaciones, invitados (nombre visible, alias de Mercado Pago, email opcional), comprobantes de liquidación y metadatos asociados.'}</Item>
          <Item label={en ? 'Receipts/imports:' : 'Recibos/importaciones:'}>{en ? 'uploaded files/tickets, extracted text, detected amount, detected merchant, suggested category, receipt status and import results you confirm.' : 'archivos/tickets cargados, texto extraído, monto detectado, comercio detectado, categoría sugerida, estado del recibo y resultados de importación que confirmás.'}</Item>
          <Item label={en ? 'Technical/security:' : 'Técnicos/seguridad:'}>{en ? 'verification codes, JWT session token, token version, notifications, recommendations, local browser storage (localStorage/sessionStorage), and technical logs/metadata as applicable. [PENDING VERIFICATION: production logs, IP/user-agent retention].' : 'códigos de verificación, token JWT de sesión, versión de token, notificaciones, recomendaciones, almacenamiento local del navegador (localStorage/sessionStorage) y logs/metadatos técnicos según corresponda. [PENDIENTE DE VERIFICACIÓN: logs de producción, retención de IP/user-agent].'}</Item>
        </ul>
      </Section>

      <Section title={en ? '3. Purposes' : '3. Finalidades del tratamiento'}>
        <ul className="list-disc pl-5 space-y-1">
          <li>{en ? 'Provide and operate the account and requested features.' : 'Prestar y operar la cuenta y las funcionalidades solicitadas.'}</li>
          <li>{en ? 'Authenticate users, prevent abuse, and secure the service.' : 'Autenticar usuarios, prevenir abuso y proteger el servicio.'}</li>
          <li>{en ? 'Send operational communications (verification/reset codes).' : 'Enviar comunicaciones operativas (códigos de verificación/recuperación).'}</li>
          <li>{en ? 'Process OCR/AI imports and generate guidance recommendations when you request them.' : 'Procesar importaciones OCR/IA y generar recomendaciones orientativas cuando lo solicitás.'}</li>
          <li>{en ? 'Manage groups, settlements and proofs.' : 'Gestionar grupos, liquidaciones y comprobantes.'}</li>
          <li>{en ? 'Respond to privacy requests and comply with applicable legal obligations.' : 'Responder solicitudes de privacidad y cumplir obligaciones legales aplicables.'}</li>
        </ul>
        <p>{en ? 'MonArgent does not sell personal data.' : 'MonArgent no vende datos personales.'}</p>
      </Section>

      <Section title={en ? '4. Third-party providers' : '4. Proveedores externos'}>
        <ul className="list-disc pl-5 space-y-1">
          <Item label="OCR.Space:">{en ? 'may receive ticket/image/PDF files and file name/content needed to extract text during import. Used only in the import context.' : 'puede recibir archivos de tickets/imágenes/PDF, nombre de archivo y contenido necesario para extraer texto durante la importación. Se usa en el contexto de importación.'}</Item>
          <Item label="Google Gemini:">{en ? 'may receive OCR text, image/PDF bytes in vision fallback, and aggregated financial context for recommendations (e.g., expenses by category, goals, limits). Used for movement extraction and guidance recommendations.' : 'puede recibir texto OCR, bytes de imagen/PDF en fallback de visión y contexto financiero agregado para recomendaciones (por ejemplo, gastos por categoría, objetivos, límites). Se usa para extracción de movimientos y recomendaciones orientativas.'}</Item>
          <Item label={en ? 'Email provider (SMTP/Brevo):' : 'Proveedor de correo (SMTP/Brevo):'}>{en ? 'receives email address and operational message content needed for verification/password recovery codes.' : 'recibe correo electrónico y contenido operativo necesario para códigos de verificación/recuperación.'}</Item>
        </ul>
        <p className="text-sm text-slate-400">
          {en
            ? 'We do not claim that providers do not store data, do not use it for other purposes, or do not perform international transfers unless verified in their current official terms/documentation. [PENDING VERIFICATION: provider terms, location, contractual safeguards].'
            : 'No afirmamos que los proveedores no almacenen datos, no los usen para otros fines o no realicen transferencias internacionales, salvo que eso esté verificado en sus términos/documentación oficial vigente. [PENDIENTE DE VERIFICACIÓN: términos de proveedores, ubicación, salvaguardas contractuales].'}
        </p>
      </Section>

      <Section title={en ? '5. Security measures' : '5. Medidas de seguridad'}>
        <ul className="list-disc pl-5 space-y-1">
          <li>{en ? 'Passwords stored using Spring Security PasswordEncoder hashing/encoding (not plain text).' : 'Contraseñas almacenadas mediante hash/codificación con PasswordEncoder de Spring Security (no en texto plano).'}</li>
          <li>{en ? 'JWT authentication (HS256), configurable expiration (default 24h), and token version invalidation on password change/reset.' : 'Autenticación JWT (HS256), expiración configurable (por defecto 24h) e invalidación por versión de token ante cambio/reset de contraseña.'}</li>
          <li>{en ? 'Authentication/access controls, configurable rate limiting, and HTTP security headers.' : 'Controles de autenticación/acceso, rate limiting configurable y encabezados de seguridad HTTP.'}</li>
          <li>{en ? 'Settlement proof validation/sanitization: JPG/PNG/PDF, 5MB max, magic bytes validation, image sanitization.' : 'Validación/sanitización de comprobantes: JPG/PNG/PDF, máximo 5MB, validación por magic bytes y saneamiento de imágenes.'}</li>
        </ul>
        <p className="text-sm text-slate-400">
          {en
            ? 'Not verified/claimed: encryption at rest, backup policy, automatic retention, production HTTPS configuration, or incident response process. [PENDING VERIFICATION/COMPLETION]. No system is infallible.'
            : 'No verificado/no afirmado: cifrado en reposo, política de backups, retención automática, configuración HTTPS real en producción o procedimiento de respuesta ante incidentes. [PENDIENTE DE VERIFICACIÓN/COMPLETAR]. Ningún sistema es infalible.'}
        </p>
      </Section>

      <Section title={en ? '6. Consent and local storage' : '6. Consentimiento y almacenamiento local'}>
        <p>
          {en
            ? 'Registration requires explicit acceptance of the Terms and Privacy Policy through separate checkboxes. The current backend flow validates both acceptances and stores acceptance version and date/time during registration/verification. Before final publication, confirm migration deployment in all environments and review whether additional specific consents are needed for optional processing.'
            : 'El registro requiere aceptación expresa de los Términos y la Política de Privacidad mediante casillas separadas. El flujo actual de backend valida ambas aceptaciones y guarda versión y fecha/hora de aceptación durante el registro/verificación. Antes de la publicación definitiva, confirmar la migración en todos los ambientes y revisar si se requieren consentimientos específicos adicionales para tratamientos opcionales.'}
        </p>
        <p>
          {en
            ? 'Browser storage observed: localStorage/sessionStorage for JWT, temporary verification/reset emails, preferences, OCR cache and PWA flags. No first-party session cookies were observed in the audited frontend.'
            : 'Almacenamiento en navegador observado: localStorage/sessionStorage para JWT, emails temporales de verificación/reset, preferencias, caché OCR y flags PWA. No se observaron cookies propias de sesión en el frontend auditado.'}
        </p>
      </Section>

      <Section title={en ? '7. Retention and account deletion' : '7. Conservación y eliminación de cuenta'}>
        <p>
          {en
            ? 'Data is kept while the account is active or until a valid deletion request is handled, unless a legitimate legal/defense/security exception applies. Retention periods are not fully defined yet. [PENDING COMPLETION].'
            : 'Los datos se conservan mientras la cuenta esté activa o hasta gestionar una solicitud válida de supresión, salvo excepción legítima legal/defensa/seguridad. Los plazos de conservación no están completamente definidos. [PENDIENTE DE COMPLETAR].'}
        </p>
        <p>
          <strong className="text-slate-200">{en ? 'Current status:' : 'Estado actual:'}</strong>{' '}
          {en
            ? 'no automated self-service account/data deletion flow was observed in the audited system. Deletion cannot depend on uninstalling or stopping use.'
            : 'no se observó un flujo automatizado de autoeliminación de cuenta/datos en el sistema auditado. La eliminación no puede depender de desinstalar o dejar de usar la app.'}
        </p>
        <p>
          <strong className="text-slate-200">{en ? 'Currently available procedure:' : 'Procedimiento actualmente disponible:'}</strong>{' '}
          {en
            ? 'request deletion by contacting the privacy email. The request must be identity-verified and handled according to technical/legal feasibility.'
            : 'solicitar la eliminación escribiendo al correo de privacidad. La solicitud debe verificarse y gestionarse según la viabilidad técnica/legal.'}
        </p>
        <p>
          <strong className="text-slate-200">{en ? 'Pending technical improvement:' : 'Mejora técnica pendiente:'}</strong>{' '}
          {en
            ? 'implement authenticated deletion request, identity confirmation, cascade deletion/anonymization, disk proof removal, internal tracking, and third-party deletion scope disclosure.'
            : 'implementar solicitud autenticada de baja, confirmación de identidad, borrado/anonimización en cascada, eliminación de comprobantes en disco, trazabilidad interna y alcance real de eliminación en terceros.'}
        </p>
      </Section>

      <Section title={en ? '8. Your rights' : '8. Tus derechos'}>
        <p>
          {en
            ? 'Under applicable Argentine law, you may request access, rectification, update, deletion/suppression, and other rights that may apply. To exercise rights, contact: '
            : 'Conforme la normativa argentina aplicable, podés solicitar acceso, rectificación, actualización, supresión/eliminación y otros derechos que correspondan. Para ejercer derechos, escribí a: '}
          <a href="mailto:monargent2026@gmail.com" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">monargent2026@gmail.com</a>.
        </p>
        <p>
          {en
            ? 'Include your name, account email, right to exercise, request details, and reasonable identity verification information. If unsatisfied, you may seek information before the AAIP through current official channels. [PENDING LEGAL VERIFICATION: final AAIP claim wording/channel].'
            : 'Incluí tu nombre, correo de la cuenta, derecho a ejercer, detalle de la solicitud e información razonable para verificar identidad. Si considerás que la solicitud no fue atendida adecuadamente, podés informarte ante la AAIP por los canales oficiales vigentes. [PENDIENTE DE VERIFICACIÓN LEGAL: texto/canal final de reclamo ante AAIP].'}
        </p>
      </Section>

      <Section title={en ? '9. Changes and contact' : '9. Cambios y contacto'}>
        <p>
          {en
            ? 'This policy may be updated. The current version will be published in the app with its update date/version. Material changes should be notified by reasonable means, and consent will be requested again when required.'
            : 'Esta política puede actualizarse. La versión vigente se publicará en la app con su fecha/versión de actualización. Los cambios sustanciales deberían notificarse por medios razonables y se solicitará consentimiento nuevamente cuando corresponda.'}
        </p>
        <p>
          {en ? 'Contact: ' : 'Contacto: '}
          <a href="mailto:monargent2026@gmail.com" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">monargent2026@gmail.com</a>
          {' · '}
          <Link to="/terminos" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">
            {en ? 'Terms and Conditions' : 'Términos y Condiciones'}
          </Link>
        </p>
      </Section>
    </LegalLayout>
  );
};

export default PrivacyPage;
